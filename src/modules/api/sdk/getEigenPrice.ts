import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getTokenPrice } from './getTokenPrice';
import { getNetworkConfig } from './utils/getNetworkConfig';

const {
  contracts: { eigenToken },
} = getNetworkConfig(EEthereumNetworkId.mainnet, 'prod');

export const getEigenPrice = (): Promise<BigNumber> =>
  getTokenPrice('eth', eigenToken);
