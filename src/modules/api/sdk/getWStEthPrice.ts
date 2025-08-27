import BigNumber from 'bignumber.js';

import { getEthPrice } from './getEthPrice';
import { getWStEthRatio } from './getWStEthRatio';

export async function getWStEthPrice(): Promise<BigNumber> {
  const ratio = await getWStEthRatio();

  const ethPrice = await getEthPrice();

  return ratio.multipliedBy(ethPrice);
}
