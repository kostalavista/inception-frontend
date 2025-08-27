import { DeFiPoolSchema, TokenProfileSchema } from 'modules/airtable';
import {
  InferAnyPopulateSchemaType,
  InferSchemaType,
} from 'modules/airtable/lib/types';

type TToken = InferSchemaType<typeof TokenProfileSchema>;

export const getInceptionToken = (
  pool: InferAnyPopulateSchemaType<typeof DeFiPoolSchema, 'tokensAggregated'>,
): TToken | undefined => {
  return pool.tokensAggregated.find(token => token.symbol.startsWith('in'));
};
