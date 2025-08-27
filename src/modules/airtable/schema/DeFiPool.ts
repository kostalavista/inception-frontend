import { Field, Reference, Schema } from '../lib';
import { ChainSchema } from './Chain';
import { CompanyProfileSchema } from './CompanyProfile';
import { PointProfileSchema } from './PointProfile';
import { TokenProfileSchema } from './TokenProfile';

type TDeFiPoolStatus =
  | 'Active'
  | 'Planned'
  | 'In progress'
  | 'Terminated'
  | 'To discontinue'
  | 'Idea';

export const DeFiPoolSchema = new Schema({
  tableID: 'tbly1lTYQ8m4aVYdV',
  tableName: 'DeFi Integrations Listing [EDITS IMPACT WEBSITE]',
  viewID: 'viwpq3A5qNhlytLCL',
  fields: {
    name: new Field<string>({
      id: 'fldLAxVunQoUAOzwX',
      name: 'Pool Name',
    }),
    poolTypes: [
      new Field<string>({
        id: 'fldkrNr0kVs8whJ5b',
        name: 'Token/Pool Type',
      }),
    ],
    protocols: [
      new Reference({
        id: 'flduZAj7ErBxiodvb',
        name: 'Protocol',
        ref: CompanyProfileSchema,
      }),
    ],
    chains: [
      new Reference({
        id: 'fldFRWVZhTVm25SBF',
        name: 'Chain',
        ref: ChainSchema,
      }),
    ],
    tokensAggregated: [
      new Reference({
        id: 'fldNHV30KEBW3uXho',
        name: 'Tokens Profile',
        ref: TokenProfileSchema,
      }),
    ],
    tokenIssuers: [
      new Field<string>({
        id: 'fldEoLnPAb9XBLyKN',
        name: 'Token Issuers',
      }),
    ],
    status: new Field<TDeFiPoolStatus>({
      id: 'fldk1tVzYRPa52YVr',
      name: 'Status',
    }),
    link: new Field<string>({
      id: 'fldb4DBr3xzZrzQxO',
      name: 'Pool Link',
    }),
    order: new Field<number>({
      id: 'fldIiHurJjhFHBO1Y',
      name: 'Order inside',
      format: (value: number) => value ?? 1000,
    }),
    protocolOrder: new Field<number>({
      id: 'fldYmscOSb9K7aPPZ',
      name: 'Protocol Order',
      format: (value: number) => value ?? 1000,
    }),
    lamaId: new Field<string>({
      id: 'fldIyX2F3aDbSiKSd',
      name: 'Lama ID',
    }),
    pointsProfile: [
      new Reference({
        id: 'fldooHHifTHk8Tnxj',
        name: 'Points Profile',
        ref: PointProfileSchema,
      }),
    ],
    pointsMultiplier: new Field<string[]>({
      id: 'fldSqNClt9q1IrfG7',
      name: 'Point Multiplier',
      format: value => (value ?? '').toString().replaceAll(' ', '').split(';'),
    }),
    featured: new Field<boolean>({
      id: 'fldUO6BjGLrE3hMcp',
      name: 'Featured',
      format: value => (value ?? '').toString().toLowerCase() === 'yes',
    }),
  },
});
