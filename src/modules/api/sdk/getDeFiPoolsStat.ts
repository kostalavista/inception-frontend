import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';

const { defilama } = getApiConfig();

interface IDefiLamaResponse {
  status: 'success' | 'error';
  data: {
    chain: string;
    project: string;
    symbol: string;
    apy: number;
    tvlUsd: number;
    underlyingTokens: string[];
    pool: string;
  }[];
}

export interface IGetDefiPoolsStatData {
  [key: string]: {
    apr: BigNumber;
    tvl: BigNumber;
  };
}

export async function getDeFiPoolsStat(
  poolIds: string[],
): Promise<IGetDefiPoolsStatData> {
  const stat = await Promise.all(poolIds.map(apiCall));

  return stat.reduce((prev, curr) => {
    if (!curr) return prev;

    const { poolId, apr, tvl } = curr;

    return { ...prev, [poolId]: { apr, tvl } };
  }, {} as IGetDefiPoolsStatData);
}

async function apiCall(poolId: string) {
  try {
    const response = await fetch(`${defilama}/poolsEnriched?pool=${poolId}`);
    const res: IDefiLamaResponse = await response.json();

    const { data, status } = res;

    if (status !== 'success') {
      throw new Error('Error fetching pool stat');
    }

    if (!data[0]) return;

    const { apy, tvlUsd } = data[0];

    return {
      poolId,
      apr: new BigNumber(apy),
      tvl: new BigNumber(tvlUsd),
    };
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
}
