import BigNumber from 'bignumber.js';

import { getTokenPrice } from './getTokenPrice';

const BNB_TOKEN_IN_MAINNET = '0xb8c77482e45f1f44de1745f52c74426c631bdd52';

export const getBnbPrice = (): Promise<BigNumber> =>
  getTokenPrice('eth', BNB_TOKEN_IN_MAINNET);
