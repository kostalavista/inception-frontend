import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getReadProvider } from './utils/getReadProvider';

const ONE_ETH = convertNumberToHex(1);

/**
 * @return {Promise<BigNumber>} calculated amount of lsETH token in ETH
 */
export async function getLsEthRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, OTokenToRestake.lsETH);

  const ratio = await tokenContract.methods
    .underlyingBalanceFromShares(ONE_ETH)
    .call();

  return convertFromWei(ratio);
}
