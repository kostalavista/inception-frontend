import { EEthereumNetworkId } from '@ankr.com/provider';

import { getNetworkConfig } from './getNetworkConfig';

export function getBridgeAddress(chainId: EEthereumNetworkId): string {
  const {
    contracts: { bridge },
  } = getNetworkConfig(chainId);

  return bridge;
}
