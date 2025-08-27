export interface IFieldConfig<TValue = unknown> {
  id: string;
  name?: string;
  format?(value: unknown): TValue;
}

export class Field<TValue = unknown> {
  private readonly id: string;

  private readonly name?: string;

  readonly format: (value: unknown) => TValue;

  constructor({ id, name, format }: IFieldConfig<TValue>) {
    this.id = id;
    this.name = name;
    this.format = format ?? defaultFormat;
  }

  getName(): string | undefined {
    return this.name;
  }

  getId(): string {
    return this.id;
  }
}

const defaultFormat = <TValue>(value: unknown) => value as TValue;
