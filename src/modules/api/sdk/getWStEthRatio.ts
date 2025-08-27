import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getWStEthRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const contract = getTokenContract(provider, OTokenToRestake.wstETH);

  const ratioWei = await contract.methods.stEthPerToken().call();

  return convertFromWei(ratioWei);
}
