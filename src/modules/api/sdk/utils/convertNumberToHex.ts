import BigNumber from 'bignumber.js';
import web3 from 'web3';

import { ETH_SCALE } from 'modules/common/const';

export const convertNumberToHex = (
  value: BigNumber.Value,
  scale: BigNumber.Value = ETH_SCALE,
): string => {
  const num = new BigNumber(value).multipliedBy(scale).decimalPlaces(0);

  return web3.utils.numberToHex(num.toString(10));
};
