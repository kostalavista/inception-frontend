import BigNumber from 'bignumber.js';

import { OInceptionToken, TInceptionToken } from 'modules/api/sdk/types';
import { getApiConfig } from 'modules/common/apiConfig';
import { ZERO } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';

import { getNativeToken } from './utils/getTokenPair';

interface ILrtAprRequestConfig {
  poolId: string;
  tokenId: string;
}

const lrtAPRIds: { [key in TInceptionToken]?: ILrtAprRequestConfig | null } = {
  [OInceptionToken.instETH]: { poolId: 'inceptionlrt', tokenId: 'insteth' },
  [OInceptionToken.inEIGEN]: { poolId: 'inceptionlrt', tokenId: 'ineigen' },
  [OInceptionToken.insFRAX]: { poolId: 'inceptionlrt', tokenId: 'insfrax' },
  [OInceptionToken.intBTC]: { poolId: 'inceptionlrt', tokenId: 'intbtc' },
  [OInceptionToken.inslisBNB]: { poolId: 'inceptionlrt', tokenId: 'inslisbnb' },
};

const tokens = Object.values<TInceptionToken>(OInceptionToken);

/**
 * Returns all liquid staking token (LST) APRs.
 */
export async function getAllLrtAPRs(): Promise<
  Record<TInceptionToken, BigNumber>
> {
  const promises = tokens.map(async token => {
    const nativeToken = getNativeToken(token);
    const apr = availableTokens[nativeToken] ? await getLrtAPR(token) : ZERO;
    return [token, apr];
  });

  const aprs = await Promise.all(promises);

  return Object.fromEntries(aprs);
}

/**
 * Returns liquid staking token (LST) APR.
 *
 * @see https://data.stakingwatch.io/api/v0.1/metric/apr/{collection}/{item}/apr_7d
 * @return {Promise<BigNumber>}
 */
export async function getLrtAPR(token: TInceptionToken): Promise<BigNumber> {
  const { stakingWatch } = getApiConfig();

  const config = lrtAPRIds[token];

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
