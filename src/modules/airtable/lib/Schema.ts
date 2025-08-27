import { FieldSet } from 'airtable/lib/field_set';
import type AirtableRecord from 'airtable/lib/record';

import type { Field } from './fields/Field';
import type { InferSchemaType, TFieldsRecord } from './types';

export interface ISchemaConfig<TFields extends TFieldsRecord> {
  tableID: string;
  tableName: string;
  viewID?: string;
  fields: TFields;
}

export class Schema<TFields extends TFieldsRecord = TFieldsRecord> {
  private readonly tableID: string;

  private readonly tableName: string;

  private readonly viewID?: string;

  private readonly fields: TFields;

  constructor({ tableID, tableName, viewID, fields }: ISchemaConfig<TFields>) {
    this.tableID = tableID;
    this.tableName = tableName;
    this.viewID = viewID;
    this.fields = fields;
  }

  getTableId(): string {
    return this.tableID;
  }

  getTableName(): string {
    return this.tableName;
  }

  getViewId(): string | undefined {
    return this.viewID;
  }

  getFields(): TFields {
    return this.fields;
  }

  getFieldInstance(field: keyof TFields): Field {
    const [fieldInstance] = [this.fields[field]].flat();

    return fieldInstance;
  }

  getFieldId(field: keyof TFields): string {
    return this.getFieldInstance(field).getId();
  }

  parse(record: AirtableRecord<FieldSet>): InferSchemaType<this> {
    const data = {
      id: record.getId(),
    } as InferSchemaType<this>;

    for (const field in this.fields) {
      if (Object.hasOwn(this.fields, field)) {
        const [fieldInstance] = [this.fields[field]].flat();

        const value = record.get(fieldInstance.getId());

        data[field] = fieldInstance.format(
          value,
        ) as InferSchemaType<this>[Extract<keyof TFields, string>];
      }
    }

    return data;
  }
}
