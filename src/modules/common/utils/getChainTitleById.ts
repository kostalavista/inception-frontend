import { EEthereumNetworkId } from '@ankr.com/provider';

import { t } from 'modules/i18n';

/**
 * Returns chain title by id
 * @example
 * getChainTitleById(1) // 'Ethereum Mainnet'
 */
export const getChainTitleById = (chainId: number): string => {
  switch (chainId) {
    case EEthereumNetworkId.mainnet:
      return t('chains.1');
    case EEthereumNetworkId.holesky:
      return t('chains.17000');
    case EEthereumNetworkId.arbitrumSepoliaTestnet:
      return t('chains.421614');
    case EEthereumNetworkId.arbitrum:
      return t('chains.42161');
    case EEthereumNetworkId.xlayer:
      return t('chains.196');
    case EEthereumNetworkId.xlayerTestnet:
      return t('chains.195');
    case EEthereumNetworkId.blast:
      return t('chains.81457');
    case EEthereumNetworkId.blastTestnet:
      return t('chains.168587773');
    case EEthereumNetworkId.mode:
      return t('chains.34443');
    case EEthereumNetworkId.linea:
      return t('chains.59144');
    case EEthereumNetworkId.smartchain:
      return t('chains.56');
    case EEthereumNetworkId.smartchainTestnet:
      return t('chains.97');
    case EEthereumNetworkId.optimism:
      return t('chains.10');
    case EEthereumNetworkId.optimismSepolia:
      return t('chains.11155420');
    case EEthereumNetworkId.base:
      return t('chains.8453');
    case EEthereumNetworkId.fraxtal:
      return t('chains.252');
    case EEthereumNetworkId.sepolia:
      return t('chains.11155111');
    case EEthereumNetworkId.zircuitMainnet:
      return t('chains.48900');
    default:
      return chainId.toString();
  }
};
