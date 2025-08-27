import { FieldSet } from 'airtable/lib/field_set';
import type { QueryParams } from 'airtable/lib/query_params';

import type { Schema } from './Schema';
import type { TSchemaField, TSort } from './types';

export class QueryBuilder<TSchema extends Schema> {
  private readonly schema: TSchema;

  private fields = new Set<string>();

  private filter: string | undefined;

  private sorting = new Map<string, TSort>();

  private pageSize?: number;

  private offset?: number;

  constructor(schema: TSchema) {
    this.schema = schema;
  }

  select(...fields: TSchemaField<TSchema>[]): this {
    for (const field of fields) {
      const fieldInstance = this.schema.getFieldInstance(field as string);

      this.fields.add(fieldInstance.getId());
    }

    return this;
  }

  where(cond: string): this {
    this.filter = cond;

    return this;
  }

  sort(sorting: { [key in TSchemaField<TSchema>]?: TSort }): this {
    for (const field in sorting) {
      if (Object.hasOwn(sorting, field)) {
        const value = sorting[field];
        const fieldInstance = this.schema.getFieldInstance(field);

        if (value) {
          this.sorting.set(fieldInstance.getId(), value);
        }
      }
    }

    return this;
  }

  limit(pageSize: number): this {
    this.pageSize = pageSize;
    return this;
  }

  skip(skip: number): this {
    this.offset = skip;
    return this;
  }

  toQueryParams(): QueryParams<FieldSet> {
    const params = {} as QueryParams<FieldSet>;

    if (this.fields.size) {
      params.fields = Array.from(this.fields);
    }

    if (this.sorting.size) {
      params.sort = Array.from(this.sorting.entries()).map(
        ([field, direction]) => ({
          field,
          direction,
        }),
      );
    }

    if (this.filter) {
      params.filterByFormula = this.filter;
    }

    if (this.pageSize) {
      params.pageSize = this.pageSize;
    }

    if (this.offset) {
      params.offset = this.offset;
    }

    return params;
  }
}
