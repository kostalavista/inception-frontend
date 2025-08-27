import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getReadProvider } from './utils/getReadProvider';

/**
 * @param {TInceptionToken} token - token to check allowance for
 * @param {string} userAddress - user address
 * @returns the allowance of the token contract for the bridge contract
 */
export async function getBridgeAllowance(
  token: TInceptionToken,
  userAddress: string,
): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, token);
  const {
    contracts: { bridge },
  } = getNetworkConfig(provider.currentChain);

  const data: string = await tokenContract.methods
    .allowance(userAddress, bridge)
    .call();

  return convertFromWei(data);
}
