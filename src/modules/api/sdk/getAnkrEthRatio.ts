import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getAnkrEthRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, OTokenToRestake.ankrETH);
  const ratio = await tokenContract.methods.ratio().call();

  return convertFromWei(ratio);
}
