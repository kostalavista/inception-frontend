import { Client, DeFiPoolSchema } from 'modules/airtable';
import { and, eq, field, QueryBuilder } from 'modules/airtable/lib';
import { getApiConfig } from 'modules/common/apiConfig';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';

import { TTokenToRestake } from './types';
import { getNativeToken } from './utils/getTokenPair';

export async function getFeaturedTokens(): Promise<TTokenToRestake[]> {
  const { bff } = getApiConfig();

  const AirtableClient = new Client({
    apiKey: 'MOCK_API_KEY',
    endpointUrl: `${bff}/airtable/proxy`,
    baseId: 'appcrfJ81haCqAedT',
  });

  const repository = AirtableClient.getRepository(DeFiPoolSchema);
  const query = new QueryBuilder(DeFiPoolSchema)
    .select('tokensAggregated', 'pointsMultiplier', 'pointsProfile', 'chains')
    .where(
      and(
        eq(field(DeFiPoolSchema, 'poolTypes'), 'Liquid Restaking'),
        eq(field(DeFiPoolSchema, 'status'), 'Active'),
        eq(field(DeFiPoolSchema, 'featured'), 'yes'),
      ),
    )
    .toQueryParams();

  const data = await repository.findMany({
    query,
    populate: ['tokensAggregated'],
  });

  return data.reduce((acc, pool) => {
    const [token] = pool.tokensAggregated ?? [];

    if (!token || !isInceptionTokenValid(token.symbol)) return acc;

    const nativeToken = getNativeToken(token.symbol);

    acc.push(nativeToken);

    return acc;
  }, [] as TTokenToRestake[]);
}
