import {
  AvailableReadProviders,
  NETWORK_ID_BY_READ_PROVIDER,
  Web3KeyReadProvider,
} from '@ankr.com/provider';

import { ProviderManagerSingleton } from 'modules/api/ProviderManagerSingleton';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';

const PROVIDER_BY_CHAIN_ID = Object.entries(NETWORK_ID_BY_READ_PROVIDER).reduce(
  (prev, [providerId, chainId]) => ({
    ...prev,
    [chainId]: providerId as AvailableReadProviders,
  }),
  {} as Record<number, AvailableReadProviders>,
);

export async function getReadProvider(
  chainId: number = ETH_NETWORK_BY_ENV,
): Promise<Web3KeyReadProvider> {
  const providerId = PROVIDER_BY_CHAIN_ID[chainId];

  if (!providerId) {
    throw new Error('Unknown network');
  }

  const providerManager = ProviderManagerSingleton.getInstance();
  const provider = await providerManager.getETHReadProvider(providerId);

  provider.currentChain = chainId;

  return provider;
}
