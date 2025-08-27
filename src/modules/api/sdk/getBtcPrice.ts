import BigNumber from 'bignumber.js';

import { getTokenPrice } from './getTokenPrice';

const BTC_TOKEN_IN_MAINNET = '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599';

export const getBtcPrice = (): Promise<BigNumber> =>
  getTokenPrice('eth', BTC_TOKEN_IN_MAINNET);
