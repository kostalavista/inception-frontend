import {
  AvailableReadProviders,
  IExtraProviders,
  IProviders,
  ProviderManager,
} from '@ankr.com/provider';

import { getApiConfig } from 'modules/common/apiConfig';

const { multiRPC } = getApiConfig();

const RPC_URLS: Partial<Record<AvailableReadProviders, string>> = {
  [AvailableReadProviders.ethMainnet]: `${multiRPC}/eth`,
  [AvailableReadProviders.ethHolesky]: `${multiRPC}/eth_holesky`,
  [AvailableReadProviders.ethSepolia]: `${multiRPC}/eth_sepolia`,
  [AvailableReadProviders.blast]: `${multiRPC}/blast`,
  [AvailableReadProviders.blastTestnet]: `${multiRPC}/blast_testnet_sepolia`,
  [AvailableReadProviders.binanceChain]: `${multiRPC}/bsc`,
  [AvailableReadProviders.binanceChainTest]: `${multiRPC}/bsc_testnet_chapel`,
  [AvailableReadProviders.arbitrum]: `${multiRPC}/arbitrum`,
  [AvailableReadProviders.arbitrumSepoliaTestnet]: `${multiRPC}/arbitrum_sepolia`,
  [AvailableReadProviders.optimism]: `${multiRPC}/optimism`,
  [AvailableReadProviders.optimismSepolia]: `${multiRPC}/optimism_sepolia`,
  [AvailableReadProviders.base]: `${multiRPC}/base`,
  [AvailableReadProviders.fraxtal]: `https://rpc.frax.com`,
  [AvailableReadProviders.xlayer]: `${multiRPC}/xlayer`,
  [AvailableReadProviders.xlayerTestnet]: `${multiRPC}/xlayer_testnet`,
  [AvailableReadProviders.zircuitMainnet]: `https://zircuit-mainnet.drpc.org`,
};
export class ProviderManagerSingleton {
  /**
   * Provider manager instance
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private static instance: ProviderManager<any>;

  /**
   * Initialization method for provider manager
   */
  public static getInstance<
    ProvidersMap extends IProviders & IExtraProviders,
  >(): ProviderManager<ProvidersMap> {
    if (ProviderManagerSingleton.instance) {
      return ProviderManagerSingleton.instance;
    }

    ProviderManagerSingleton.instance = new ProviderManager<ProvidersMap>(
      undefined,
      RPC_URLS,
    );

    return ProviderManagerSingleton.instance;
  }
}
