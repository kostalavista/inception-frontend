import type { Field } from './fields/Field';
import { Reference } from './fields/Reference';
import type { Schema } from './Schema';

export type TFieldsRecord = Record<string, Field | readonly [Field]>;

export type TFieldDef<TField extends Field | readonly [Field]> =
  TField extends readonly [Field]
    ? TField[0]
    : TField extends Field
    ? TField
    : never;

export type TFieldType<TField extends Field | readonly [Field]> =
  TField extends readonly [Field]
    ? ReturnType<TField[0]['format']>[]
    : TField extends Field
    ? ReturnType<TField['format']>
    : never;

export type TSchemaFields<TSchema extends Schema> = ReturnType<
  TSchema['getFields']
>;

export type TSchemaField<TSchema extends Schema> = keyof TSchemaFields<TSchema>;

export type TSchemaReferenceFields<TSchema extends Schema> = {
  [key in TSchemaField<TSchema> as Extract<
    TFieldDef<TSchemaFields<TSchema>[key]>,
    Reference<Schema>
  > extends never
    ? never
    : key]: Extract<TFieldDef<TSchemaFields<TSchema>[key]>, Reference<Schema>>;
};

export type TSchemaReferenceField<TSchema extends Schema> =
  keyof TSchemaReferenceFields<TSchema>;

export type InferSchemaType<
  TSchema extends Schema,
  TPopulate extends TSchemaReferenceField<TSchema> = never,
> = { id: string } & {
  [key in TSchemaField<TSchema>]: Extract<TPopulate, key> extends never
    ? TFieldType<TSchemaFields<TSchema>[key]> extends unknown[]
      ? Exclude<
          TFieldType<TSchemaFields<TSchema>[key]>[number],
          InferSchemaType<Schema>
        >[]
      : Exclude<
          TFieldType<TSchemaFields<TSchema>[key]>,
          InferSchemaType<Schema>
        >
    : TFieldType<TSchemaFields<TSchema>[key]> extends unknown[]
    ? Exclude<TFieldType<TSchemaFields<TSchema>[key]>[number], string>[]
    : Exclude<TFieldType<TSchemaFields<TSchema>[key]>, string>;
};

export type InferAnyPopulateSchemaType<
  TSchema extends Schema,
  TPopulate extends TSchemaReferenceField<TSchema> = never,
> = { id: string } & {
  [key in TSchemaField<TSchema>]: Extract<TPopulate, key> extends never
    ? TFieldType<TSchemaFields<TSchema>[key]>
    : TFieldType<TSchemaFields<TSchema>[key]> extends unknown[]
    ? Exclude<TFieldType<TSchemaFields<TSchema>[key]>[number], string>[]
    : Exclude<TFieldType<TSchemaFields<TSchema>[key]>, string>;
};

export type TSort = 'asc' | 'desc';
