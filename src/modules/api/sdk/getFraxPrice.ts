import BigNumber from 'bignumber.js';

import { getTokenPrice } from './getTokenPrice';

const FRAX_TOKEN_IN_MAINNET = '0x853d955acef822db058eb8505911ed77f175b99e';

export const getFraxPrice = (): Promise<BigNumber> =>
  getTokenPrice('eth', FRAX_TOKEN_IN_MAINNET);
