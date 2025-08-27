import type Airtable from 'airtable';
import { FieldSet } from 'airtable/lib/field_set';
import type { QueryParams } from 'airtable/lib/query_params';

import { eq } from './expressions/eq';
import { or } from './expressions/or';
import { recordId } from './expressions/recordId';
import { Reference } from './fields/Reference';
import { QueryBuilder } from './QueryBuilder';
import type { Schema } from './Schema';
import type { InferSchemaType, TSchemaReferenceField } from './types';

export class Repository<TSchema extends Schema> {
  private readonly client: Airtable.Base;

  private readonly schema: TSchema;

  constructor(client: Airtable.Base, schema: TSchema) {
    this.client = client;
    this.schema = schema;
  }

  async find<TPopulate extends TSchemaReferenceField<TSchema>>(
    id: string,
    { populate = [] }: { populate?: TPopulate[] } = {},
  ): Promise<InferSchemaType<TSchema, TPopulate[][number]>> {
    const data = await this.table.find(id);

    const [populatedData] = await this.populateReferences(
      [this.schema.parse(data)],
      populate,
    );

    return populatedData;
  }

  async findMany<TPopulate extends TSchemaReferenceField<TSchema>>({
    query,
    populate = [],
  }: {
    query?: QueryParams<FieldSet>;
    populate?: TPopulate[];
  }): Promise<InferSchemaType<TSchema, TPopulate[][number]>[]> {
    try {
      const params = this.prepareParams(query);

      const data = await this.table.select(params).firstPage();

      const mappedData = data.map(record => this.schema.parse(record));

      return this.populateReferences(mappedData, populate);
    } catch {
      return [];
    }
  }

  private get table() {
    return this.client.table<FieldSet>(this.schema.getTableName());
  }

  private prepareParams(query: QueryParams<FieldSet> = {}) {
    const params = { ...query, returnFieldsByFieldId: true };

    if (this.schema.getViewId()) {
      params.view = this.schema.getViewId();
    }

    return params;
  }

  private async populateReferences<
    TPopulate extends TSchemaReferenceField<TSchema>,
  >(
    data: InferSchemaType<TSchema>[],
    populate: TPopulate[],
  ): Promise<InferSchemaType<TSchema, TPopulate[][number]>[]> {
    const promises: Promise<void>[] = [];

    const referenceData = populate.reduce(
      (fields, field) => ({ ...fields, [field]: [] }),
      {} as Record<TSchemaReferenceField<TSchema>, InferSchemaType<Schema>[]>,
    );

    for (const field in referenceData) {
      if (Object.hasOwn(referenceData, field)) {
        const fieldInstance = this.schema.getFieldInstance(field);

        if (fieldInstance instanceof Reference) {
          const schema = fieldInstance.getRef();
          const repository = new Repository(this.client, schema);
          const values = Array.from(
            new Set(data.flatMap(record => record[field])),
          ).filter(Boolean) as string[];

          const query = new QueryBuilder(schema)
            .where(or(...values.map(id => eq(recordId(), id))))
            .toQueryParams();

          promises.push(
            repository.findMany({ query }).then(refData => {
              referenceData[field] = refData;
            }),
          );
        }
      }
    }

    await Promise.all(promises);

    return data.map(record => {
      const populatedRecord = { ...record } as InferSchemaType<
        TSchema,
        (typeof populate)[number]
      >;

      for (const field in referenceData) {
        if (
          Object.hasOwn(referenceData, field) &&
          Object.hasOwn(populatedRecord, field)
        ) {
          const idValue = [record[field]].flat() as string[];

          const referenceValue = referenceData[field]
            .filter(({ id }) => idValue.includes(id))
            .sort((a, b) => idValue.indexOf(a.id) - idValue.indexOf(b.id));

          // TODO: Fix type
          // @ts-expect-error wrong type
          populatedRecord[field] = Array.isArray(populatedRecord[field])
            ? referenceValue
            : referenceValue[0];
        }
      }

      return populatedRecord;
    });
  }
}
