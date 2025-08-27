import { Field, Schema } from '../lib';

export const ChainSchema = new Schema({
  tableID: 'tblV4VoWDXPyHeZRz',
  tableName: 'Chains',
  fields: {
    name: new Field<string>({ id: 'fldhpf5uO9GarL1Eu', name: 'Chain Name' }),
    chainId: new Field<number>({
      id: 'fldynHnfXjCF7i1iF',
      name: 'Chain ID',
      format: Number,
    }),
  },
});
