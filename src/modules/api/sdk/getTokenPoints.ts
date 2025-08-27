import { EEthereumNetworkId } from '@ankr.com/provider';

import { Client, DeFiPoolSchema } from 'modules/airtable';
import { and, eq, field, QueryBuilder } from 'modules/airtable/lib';
import { getApiConfig } from 'modules/common/apiConfig';

import { ITokenPoint, TInceptionToken } from './types';
import { getPoolPoints } from './utils/getPoolPoints';

export type TTokenPoints = {
  chainId: EEthereumNetworkId;
  token: TInceptionToken;
  points: ITokenPoint[];
};

export async function getTokenPoints(): Promise<TTokenPoints[]> {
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
      ),
    )
    .toQueryParams();

  const data = await repository.findMany({
    query,
    populate: ['tokensAggregated', 'pointsProfile', 'chains'],
  });

  return data.reduce((acc, pool) => {
    const [chain] = pool.chains ?? [];
    const [token] = pool.tokensAggregated ?? [];

    if (!chain || !token) return acc;

    const points = getPoolPoints(pool);

    if (!points.length) return acc;

    acc.push({
      chainId: chain.chainId,
      token: token.symbol?.trim() as TInceptionToken,
      points,
    });

    return acc;
  }, [] as TTokenPoints[]);
}
