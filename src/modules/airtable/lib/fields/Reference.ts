import type { Schema } from '../Schema';
import type { InferSchemaType } from '../types';
import type { IFieldConfig } from './Field';
import { Field } from './Field';

export interface IReferenceConfig<TRefSchema extends Schema>
  extends IFieldConfig {
  ref: TRefSchema;
}

export class Reference<TRefSchema extends Schema> extends Field<
  string | InferSchemaType<TRefSchema>
> {
  private readonly ref: TRefSchema;

  constructor({ id, name, ref }: IReferenceConfig<TRefSchema>) {
    super({ id, name });

    this.ref = ref;
  }

  getRef(): TRefSchema {
    return this.ref;
  }
}
