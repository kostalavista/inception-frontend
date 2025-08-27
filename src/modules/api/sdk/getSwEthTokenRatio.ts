import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

/**
 * Returns the calculated amount of swETH token in ETH.
 *
 * @return {Promise<BigNumber>} Ratio of swETH to ETH
 */
export async function getSwEthTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, OTokenToRestake.swETH);

  const ratio = await tokenContract.methods.swETHToETHRate().call();

  return convertFromWei(ratio);
}
