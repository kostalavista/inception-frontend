import { EthereumWeb3KeyProvider } from '@ankr.com/provider';

import { ProviderManagerSingleton } from 'modules/api/ProviderManagerSingleton';

export async function getWriteProvider(
  walletId?: string,
): Promise<EthereumWeb3KeyProvider> {
  const providerManager = ProviderManagerSingleton.getInstance();
  return providerManager.getETHWriteProvider(walletId);
}
