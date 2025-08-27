import { Client, DeFiPoolSchema } from 'modules/airtable';
import { and, eq, field, not, QueryBuilder } from 'modules/airtable/lib';
import { InferSchemaType } from 'modules/airtable/lib/types';
import { getApiConfig } from 'modules/common/apiConfig';

export type TFeaturedDeFiPoolData = InferSchemaType<
  typeof DeFiPoolSchema,
  'protocols' | 'tokensAggregated' | 'chains'
>;

export async function getFeaturedDeFiPools(): Promise<TFeaturedDeFiPoolData[]> {
  const { bff } = getApiConfig();

  const AirtableClient = new Client({
    apiKey: 'MOCK_API_KEY',
    endpointUrl: `${bff}/airtable/proxy`,
    baseId: 'appcrfJ81haCqAedT',
  });

  const repository = AirtableClient.getRepository(DeFiPoolSchema);
  const query = new QueryBuilder(DeFiPoolSchema)
    .select(
      'name',
      'poolTypes',
      'link',
      'protocols',
      'tokensAggregated',
      'chains',
      'order',
      'lamaId',
      'featured',
    )
    .where(
      and(
        not(eq(field(DeFiPoolSchema, 'poolTypes'), 'Liquid Restaking')),
        eq(field(DeFiPoolSchema, 'status'), 'Active'),
        eq(field(DeFiPoolSchema, 'featured'), 'yes'),
      ),
    )
    .sort({ order: 'asc' })
    .toQueryParams();

  const data = await repository.findMany({
    query,
    populate: ['protocols', 'tokensAggregated', 'chains'],
  });

  return data;
}
