import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getBtcPrice } from './getBtcPrice';
import { getTokenPrice } from './getTokenPrice';
import { getNetworkConfig } from './utils/getNetworkConfig';

export async function getTBtcTokenRatio(): Promise<BigNumber> {
  const {
    contracts: { tBTCToken },
  } = getNetworkConfig(EEthereumNetworkId.mainnet);

  const [btcPrice, tBTCPrice] = await Promise.all([
    getBtcPrice(),
    getTokenPrice('eth', tBTCToken),
  ]);

  return tBTCPrice.div(btcPrice);
}
