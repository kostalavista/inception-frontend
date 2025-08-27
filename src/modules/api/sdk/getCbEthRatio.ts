import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getCbEthRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, OTokenToRestake.cbETH);
  const ratio = await tokenContract.methods.exchangeRate().call();

  return convertFromWei(ratio);
}
