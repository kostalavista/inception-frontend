import BigNumber from 'bignumber.js';

import { ONE } from 'modules/common/const';

import { getTokenContract } from './contract';
import { getEthPrice } from './getEthPrice';
import { OExtraTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { convertToWei } from './utils/convertToWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getWOEthPrice(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const contract = getTokenContract(provider, OExtraTokenToRestake.woETH);

  const ratioWei = await contract.methods
    .convertToAssets(convertToWei(ONE))
    .call();

  const ratio = convertFromWei(ratioWei);

  const ethPrice = await getEthPrice();

  return ratio.multipliedBy(ethPrice);
}
