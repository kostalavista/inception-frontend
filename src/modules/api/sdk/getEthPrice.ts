import BigNumber from 'bignumber.js';

import { getTokenPrice } from './getTokenPrice';

const ETH_TOKEN_IN_BSC = '0x2170Ed0880ac9A755fd29B2688956BD959F933F8';

export const getEthPrice = (): Promise<BigNumber> =>
  getTokenPrice('bsc', ETH_TOKEN_IN_BSC);
