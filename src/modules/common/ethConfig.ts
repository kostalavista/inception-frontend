import { EEthereumNetworkId } from '@ankr.com/provider';

import { arbitrumConfig } from './config/arbitrum';
import { arbitrumSepoliaConfig } from './config/arbitrumSepolia';
import { baseConfig } from './config/base';
import { blastConfig } from './config/blast';
import { blastTestnetConfig } from './config/blastTestnet';
import { fraxtalConfig } from './config/fraxtal';
import { holeskyConfig } from './config/holesky';
import { lineaConfig } from './config/linea';
import { mainnetConfig } from './config/mainnet';
import { modeConfig } from './config/mode';
import { optimismConfig } from './config/optimism';
import { optimismSepoliaConfig } from './config/optimismSepolia';
import { sepoliaConfig } from './config/sepolia';
import { smartchainConfig } from './config/smartchain';
import { smartchainTestnetConfig } from './config/smartchainTestnet';
import { NetworkConfig } from './config/types';
import { xlayerConfig } from './config/xlayer';
import { xlayerTestnetConfig } from './config/xlayerTestnet';
import { zircuitConfig } from './config/zircuit';
import { ENV } from './const';

type EthereumConfig = {
  [key in EEthereumNetworkId]?: NetworkConfig;
};

const DEVELOP_CONFIG: EthereumConfig = {
  [EEthereumNetworkId.holesky]: holeskyConfig,
  [EEthereumNetworkId.arbitrumSepoliaTestnet]: arbitrumSepoliaConfig,
  [EEthereumNetworkId.xlayerTestnet]: xlayerTestnetConfig,
  [EEthereumNetworkId.blastTestnet]: blastTestnetConfig,
  [EEthereumNetworkId.smartchainTestnet]: smartchainTestnetConfig,
  [EEthereumNetworkId.optimismSepolia]: optimismSepoliaConfig,
  [EEthereumNetworkId.sepolia]: sepoliaConfig,
};

const MAINNET_CONFIG: EthereumConfig = {
  [EEthereumNetworkId.mainnet]: mainnetConfig,
  [EEthereumNetworkId.linea]: lineaConfig,
  [EEthereumNetworkId.mode]: modeConfig,
  [EEthereumNetworkId.blast]: blastConfig,
  [EEthereumNetworkId.smartchain]: smartchainConfig,
  [EEthereumNetworkId.arbitrum]: arbitrumConfig,
  [EEthereumNetworkId.optimism]: optimismConfig,
  [EEthereumNetworkId.xlayer]: xlayerConfig,
  [EEthereumNetworkId.base]: baseConfig,
  [EEthereumNetworkId.fraxtal]: fraxtalConfig,
  [EEthereumNetworkId.zircuitMainnet]: zircuitConfig,
};

/**
 * Returns ethereum config for current environment.
 *
 * @param {TEnv} env - Environment. Default: current environment from the build.
 */
export function getEthConfig(env = ENV): EthereumConfig {
  switch (env) {
    case 'prod':
      return MAINNET_CONFIG;
    case 'stage':
    case 'dev':
    default:
      return DEVELOP_CONFIG;
  }
}
