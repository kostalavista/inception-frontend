import { EEthereumNetworkId } from '@ankr.com/provider';

export type TLinkType = 'tx' | 'address' | 'block' | 'token';

export type TSupportedChainIDS =
  | EEthereumNetworkId.mainnet
  | EEthereumNetworkId.holesky
  | EEthereumNetworkId.sepolia
  | EEthereumNetworkId.arbitrum
  | EEthereumNetworkId.arbitrumSepoliaTestnet
  | EEthereumNetworkId.xlayer
  | EEthereumNetworkId.xlayerTestnet
  | EEthereumNetworkId.blast
  | EEthereumNetworkId.blastTestnet
  | EEthereumNetworkId.mode
  | EEthereumNetworkId.linea
  | EEthereumNetworkId.smartchain
  | EEthereumNetworkId.smartchainTestnet
  | EEthereumNetworkId.optimism
  | EEthereumNetworkId.base
  | EEthereumNetworkId.fraxtal
  | EEthereumNetworkId.zircuitMainnet;

export const EXPLORER_URLS: Record<TSupportedChainIDS, string> = {
  [EEthereumNetworkId.mainnet]: 'https://etherscan.io',
  [EEthereumNetworkId.holesky]: 'https://holesky.etherscan.io',
  [EEthereumNetworkId.sepolia]: 'https://sepolia.etherscan.io',
  [EEthereumNetworkId.arbitrum]: 'https://arbiscan.io',
  [EEthereumNetworkId.arbitrumSepoliaTestnet]: 'https://sepolia.arbiscan.io',
  [EEthereumNetworkId.xlayer]: 'https://www.oklink.com/xlayer',
  [EEthereumNetworkId.xlayerTestnet]: 'https://www.oklink.com/xlayer-test',
  [EEthereumNetworkId.blast]: 'https://blastscan.io',
  [EEthereumNetworkId.blastTestnet]: 'https://sepolia.blastscan.io',
  [EEthereumNetworkId.mode]: 'https://modescan.io',
  [EEthereumNetworkId.linea]: 'https://lineascan.build',
  [EEthereumNetworkId.smartchain]: 'https://bscscan.com',
  [EEthereumNetworkId.smartchainTestnet]: 'https://testnet.bscscan.com',
  [EEthereumNetworkId.optimism]: 'https://optimistic.etherscan.io',
  [EEthereumNetworkId.base]: 'https://basescan.org',
  [EEthereumNetworkId.fraxtal]: 'https://fraxscan.com',
  [EEthereumNetworkId.zircuitMainnet]: 'https://explorer.zircuit.com',
};

/**
 * @param txHash - transaction hash
 * @param network - network id
 * @param type - type of link. Default is `tx`
 *
 * @returns link to the blockchain explorer
 */
export function getTxLinkByNetwork(
  txHash: string,
  network: number,
  type: TLinkType = 'tx',
): string {
  const url =
    EXPLORER_URLS[network as TSupportedChainIDS] ??
    EXPLORER_URLS[EEthereumNetworkId.mainnet];

  return `${url}/${type}/${txHash}`;
}
