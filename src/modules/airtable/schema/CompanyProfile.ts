import { Field, Schema } from '../lib';
import { IAttachment } from './types';

export const CompanyProfileSchema = new Schema({
  tableID: 'tblw75F0yfXQFr5vK',
  tableName: 'Companies Profile',
  fields: {
    name: new Field<string>({
      id: 'fldXaiBSvNfLtKHJt',
      name: 'Name',
    }),
    logo: [
      new Field<IAttachment>({
        id: 'fldRZUYtjNSplOq6c',
        name: 'Protocol Logo',
      }),
    ],
  },
});
