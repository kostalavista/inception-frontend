import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getWBEthRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, OTokenToRestake.wBETH);
  const ratio = await tokenContract.methods.exchangeRate().call();

  return convertFromWei(ratio);
}
