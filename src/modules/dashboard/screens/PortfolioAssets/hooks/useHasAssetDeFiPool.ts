import { EEthereumNetworkId } from '@ankr.com/provider';

import { TInceptionToken } from 'modules/api';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { useGetDeFiPoolsQuery } from 'modules/defi/actions/getDeFiPools';

interface IUseHasAssetDeFiPool {
  hasPool: boolean;
  isLoading: boolean;
}

export function useHasAssetDeFiPool(
  chainId: EEthereumNetworkId,
  token: TInceptionToken,
): IUseHasAssetDeFiPool {
  const { data: defiPools = [], isLoading } = useGetDeFiPoolsQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const hasPool = defiPools.some(pool => {
    const sameChain = pool.chains.some(chain => chain.chainId === chainId);
    const sameToken = pool.tokensAggregated.some(
      ({ symbol }) => symbol.toLowerCase() === token.toLowerCase(),
    );

    return sameChain && sameToken;
  });

  return {
    hasPool,
    isLoading,
  };
}
