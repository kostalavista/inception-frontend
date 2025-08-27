import { DeFiPoolSchema } from 'modules/airtable';
import { InferAnyPopulateSchemaType } from 'modules/airtable/lib/types';

export const getProtocolName = (
  pool: InferAnyPopulateSchemaType<typeof DeFiPoolSchema, 'protocols'>,
): string => pool.protocols?.map(protocol => protocol.name)?.join(', ') ?? '';
