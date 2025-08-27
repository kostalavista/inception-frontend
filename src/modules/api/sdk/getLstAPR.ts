import BigNumber from 'bignumber.js';

import { OTokenToRestake, TTokenToRestake } from 'modules/api/sdk/types';
import { getApiConfig } from 'modules/common/apiConfig';
import { ZERO } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';

interface ILstAprRequestConfig {
  poolId: string;
  tokenId: string;
}

const lstAPRIds: Record<TTokenToRestake, ILstAprRequestConfig | null> = {
  [OTokenToRestake.stETH]: { poolId: 'lido', tokenId: 'steth' },
  [OTokenToRestake.rETH]: { poolId: 'rocket-pool', tokenId: 'reth' },
  [OTokenToRestake.ankrETH]: { poolId: 'ankr', tokenId: 'ankreth' },
  [OTokenToRestake.cbETH]: { poolId: 'coinbase', tokenId: 'cbeth' },
  [OTokenToRestake.wBETH]: { poolId: 'binance', tokenId: 'wbeth' },
  [OTokenToRestake.oETH]: { poolId: 'origin', tokenId: 'oeth' },
  [OTokenToRestake.osETH]: { poolId: 'stakewise', tokenId: 'oseth' },
  [OTokenToRestake.swETH]: { poolId: 'swell', tokenId: 'sweth' },
  [OTokenToRestake.ETHx]: { poolId: 'stader', tokenId: 'ethx' },
  [OTokenToRestake.sfrxETH]: { poolId: 'frax', tokenId: 'sfrxeth' },
  [OTokenToRestake.mETH]: { poolId: 'mantle', tokenId: 'meth' },
  [OTokenToRestake.lsETH]: { poolId: 'liquid-collective', tokenId: 'lseth' },
  [OTokenToRestake.ETH]: { poolId: 'genesislrt', tokenId: 'geneth' },
  [OTokenToRestake.EIGEN]: null,
  [OTokenToRestake.tBTC]: null,
  [OTokenToRestake.slisBNB]: { poolId: 'lista', tokenId: 'slisbnb' },
  [OTokenToRestake.sFRAX]: { poolId: 'frax', tokenId: 'sfrax' },
  [OTokenToRestake.wstETH]: null,
};

const tokens = Object.values<TTokenToRestake>(OTokenToRestake);

/**
 * Returns all liquid restaking token (LRT) APRs.
 */
export async function getAllLstAPRs(): Promise<
  Record<TTokenToRestake, BigNumber>
> {
  const promises = tokens.map(async token => {
    const apr = availableTokens[token] ? await getLstAPR(token) : ZERO;
    return [token, apr];
  });

  const aprs = await Promise.all(promises);

  return Object.fromEntries(aprs);
}

/**
 * Returns liquid restaking token (LRT) APR.
 *
 * @see https://data.stakingwatch.io/api/v0.1/metric/apr/{collection}/{item}/apr_7d
 * @return {Promise<BigNumber>}
 */
export async function getLstAPR(token: TTokenToRestake): Promise<BigNumber> {
  const { stakingWatch } = getApiConfig();

  const config = lstAPRIds[token];

  if (!config) return ZERO;

  const { poolId, tokenId } = config;

  const url = `${stakingWatch}/metric/apr/${poolId}/${tokenId}/apr_7d`;

  const response = await fetch(url);
  const res = await response.json();

  const { data } = res;

  if (!data?.value) {
    throw new Error('Error fetching APR');
  }

  return new BigNumber(data.value);
}
