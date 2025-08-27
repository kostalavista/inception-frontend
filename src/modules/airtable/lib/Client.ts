import Airtable from 'airtable';

import { Repository } from './Repository';
import { Schema } from './Schema';

export interface IClientConfig extends Airtable.AirtableOptions {
  baseId: string;
}

export class Client {
  private readonly client: Airtable.Base;

  constructor({ baseId, ...config }: IClientConfig) {
    this.client = new Airtable(config).base(baseId);
  }

  getRepository<TSchema extends Schema>(schema: TSchema): Repository<TSchema> {
    return new Repository(this.client, schema);
  }
}
