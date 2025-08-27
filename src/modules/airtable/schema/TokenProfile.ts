import { Field, Schema } from '../lib';
import { IAttachment } from './types';

export const TokenProfileSchema = new Schema({
  tableID: 'tblyZKUVqU6SW352P',
  tableName: 'Tokens Profile',
  fields: {
    symbol: new Field<string>({
      id: 'fldK5A69gA1t2qBdO',
      name: 'Token Profile Symbol',
    }),
    logo: [
      new Field<IAttachment>({
        id: 'fldFAsUB5l4HKs2wC',
        name: 'Logo',
      }),
    ],
  },
});
