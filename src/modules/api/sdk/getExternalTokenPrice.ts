import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getTokenPrice } from './getTokenPrice';
import { getWOEthPrice } from './getWOEthPrice';
import { OExtraTokenToRestake, TExtraTokenToRestake } from './types';
import { getTokenAddress } from './utils/getTokenAddress';

export function getExternalTokenPrice(
  token: TExtraTokenToRestake,
): Promise<BigNumber> {
  switch (token) {
    case OExtraTokenToRestake.woETH:
      return getWOEthPrice();
    default:
      return getTokenPrice(
        'eth',
        getTokenAddress(EEthereumNetworkId.mainnet, token),
      );
  }
}
