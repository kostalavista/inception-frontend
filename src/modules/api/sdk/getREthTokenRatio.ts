import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getReadProvider } from './utils/getReadProvider';

const ONE_ETH = convertNumberToHex(1);

/**
 * Returns the calculated amount of specified token in ETH.
 *
 * @return {Promise<BigNumber>} Ratio of rETH to ETH
 */
export async function getREthTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const rEthContract = getTokenContract(provider, OTokenToRestake.rETH);
  const ratio = await rEthContract.methods.getEthValue(ONE_ETH).call();

  return convertFromWei(ratio);
}
