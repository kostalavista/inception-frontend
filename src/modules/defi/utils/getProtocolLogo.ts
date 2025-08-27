import { DeFiPoolSchema } from 'modules/airtable';
import { InferAnyPopulateSchemaType } from 'modules/airtable/lib/types';

export const getProtocolLogo = (
  pool: InferAnyPopulateSchemaType<typeof DeFiPoolSchema, 'protocols'>,
): string => {
  const [protocol] = pool.protocols ?? [];

  if (!protocol) return '';

  const [attachment] = protocol.logo ?? [];

  if (!attachment) return '';

  return attachment.url;
};
