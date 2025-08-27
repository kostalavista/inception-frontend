import { EEthereumNetworkId } from '@ankr.com/provider';

import { TDeFiPoolData } from 'modules/api';

export function getPoolsChains(pools: TDeFiPoolData[]): EEthereumNetworkId[] {
  return Array.from(
    new Set(
      pools.map(pool => pool.chains?.map(chain => chain.chainId) ?? []).flat(),
    ),
  );
}
