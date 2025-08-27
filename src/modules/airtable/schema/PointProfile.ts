import { Field, Schema } from '../lib';
import { IAttachment } from './types';

export const PointProfileSchema = new Schema({
  tableID: 'tblJfEIPzH4xsfZRK',
  tableName: 'Points Profile',
  fields: {
    name: new Field<string>({
      id: 'fldtyVtV51ELIljDx',
      name: 'Point Name',
    }),
    logo: [
      new Field<IAttachment>({
        id: 'fldMNw7eDgPdtoUMi',
        name: 'Point Logo',
      }),
    ],
  },
});
