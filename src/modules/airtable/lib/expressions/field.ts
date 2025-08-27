import { Schema } from '../Schema';
import { TSchemaField } from '../types';

export const field = <TSchema extends Schema>(
  schema: TSchema,
  field: TSchemaField<TSchema>,
): string => `{${schema.getFieldId(field as string)}}`;
