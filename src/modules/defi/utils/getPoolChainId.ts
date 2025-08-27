import { DeFiPoolSchema } from 'modules/airtable';
import { InferAnyPopulateSchemaType } from 'modules/airtable/lib/types';

export const getPoolChainId = (
  pool: InferAnyPopulateSchemaType<typeof DeFiPoolSchema, 'chains'>,
): number | undefined => {
  const [chain] = pool.chains ?? [];

  return chain?.chainId;
};
