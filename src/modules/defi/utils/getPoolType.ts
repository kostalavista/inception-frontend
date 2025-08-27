import { DeFiPoolSchema } from 'modules/airtable';
import { InferAnyPopulateSchemaType } from 'modules/airtable/lib/types';

export const getPoolType = (
  pool: InferAnyPopulateSchemaType<typeof DeFiPoolSchema>,
): string => pool.poolTypes?.join(', ') ?? '';
