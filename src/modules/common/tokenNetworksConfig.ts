import { EEthereumNetworkId } from '@ankr.com/provider';

import { OInceptionToken, TInceptionToken } from 'modules/api';

import { ENV } from './const';

type TConfig = Record<TInceptionToken, EEthereumNetworkId[]>;

const DEVELOP_CONFIG: TConfig = {
  [OInceptionToken.inETH]: [
    EEthereumNetworkId.holesky,
    EEthereumNetworkId.xlayerTestnet,
    EEthereumNetworkId.blastTestnet,
    EEthereumNetworkId.smartchainTestnet,
    EEthereumNetworkId.arbitrumSepoliaTestnet,
    EEthereumNetworkId.optimismSepolia,
  ],
  [OInceptionToken.instETH]: [
    EEthereumNetworkId.holesky,
    EEthereumNetworkId.arbitrumSepoliaTestnet,
  ],
  [OInceptionToken.inrETH]: [EEthereumNetworkId.holesky],
  [OInceptionToken.inankrETH]: [],
  [OInceptionToken.incbETH]: [],
  [OInceptionToken.inwbETH]: [],
  [OInceptionToken.inoETH]: [],
  [OInceptionToken.inosETH]: [],
  [OInceptionToken.inswETH]: [],
  [OInceptionToken.inETHx]: [],
  [OInceptionToken.insfrxETH]: [],
  [OInceptionToken.inmETH]: [],
  [OInceptionToken.inlsETH]: [],
  [OInceptionToken.inEIGEN]: [],
  [OInceptionToken.intBTC]: [],
  [OInceptionToken.inslisBNB]: [],
  [OInceptionToken.insFRAX]: [],
  [OInceptionToken.inwstETHs]: [EEthereumNetworkId.sepolia],
};

const PROD_CONFIG: TConfig = {
  [OInceptionToken.inETH]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.linea,
    EEthereumNetworkId.mode,
    EEthereumNetworkId.blast,
    EEthereumNetworkId.smartchain,
    EEthereumNetworkId.arbitrum,
    EEthereumNetworkId.optimism,
    EEthereumNetworkId.xlayer,
  ],
  [OInceptionToken.instETH]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.arbitrum,
    EEthereumNetworkId.optimism,
    EEthereumNetworkId.linea,
  ],
  [OInceptionToken.inrETH]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inankrETH]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.mode,
    EEthereumNetworkId.smartchain,
    EEthereumNetworkId.linea,
  ],
  [OInceptionToken.incbETH]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.base,
  ],
  [OInceptionToken.inwbETH]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.smartchain,
  ],
  [OInceptionToken.inoETH]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inosETH]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inswETH]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inETHx]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.insfrxETH]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.fraxtal,
  ],
  [OInceptionToken.inmETH]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inlsETH]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inEIGEN]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.intBTC]: [EEthereumNetworkId.mainnet],
  [OInceptionToken.inslisBNB]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.smartchain,
  ],
  [OInceptionToken.insFRAX]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.fraxtal,
  ],
  [OInceptionToken.inwstETHs]: [
    EEthereumNetworkId.mainnet,
    EEthereumNetworkId.zircuitMainnet,
  ],
};

export function getTokenNetworksConfig(env = ENV): TConfig {
  switch (env) {
    case 'prod':
      return PROD_CONFIG;
    case 'stage':
    case 'dev':
    default:
      return DEVELOP_CONFIG;
  }
}
