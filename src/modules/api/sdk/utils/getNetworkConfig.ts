import { EEthereumNetworkId } from '@ankr.com/provider';

import { NetworkConfig } from 'modules/common/config/types';
import { getEthConfig } from 'modules/common/ethConfig';
import { TEnv } from 'modules/common/types';

export function getNetworkConfig(
  chainId: EEthereumNetworkId,
  env?: TEnv,
): NetworkConfig {
  const networkConfig = getEthConfig(env)[chainId];

  if (!networkConfig) {
    throw new Error(
      `NetworkConfig for chain ${String(chainId)} is not defined`,
    );
  }

  return networkConfig;
}
