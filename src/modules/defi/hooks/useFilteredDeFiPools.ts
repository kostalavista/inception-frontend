import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import {
  getNativeToken,
  IGetDefiPoolsStatData,
  TDeFiPoolData,
  TInceptionToken,
} from 'modules/api';
import { ACTION_CACHE_TIME_LONG, ZERO } from 'modules/common/const';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { useGetDeFiPoolsQuery } from 'modules/defi/actions/getDeFiPools';

import { selectDeFiFilters } from '../store/defiFilters';
import { getInceptionToken } from '../utils/getInceptionToken';
import { useDeFiPoolsStat } from './useDeFiPoolsStat';

interface TFilteredDeFiPoolsData {
  pools: TDeFiPoolData[];
  isLoading: boolean;
}

export function useFilteredDeFiPools(): TFilteredDeFiPoolsData {
  const {
    filterNetworks,
    filterLst,
    filterLrt,
    filterCategories,
    filterSearch,
    sortKey,
    sortOrder,
  } = useSelector(selectDeFiFilters);

  const { data: allPools = [], isLoading: poolsIsLoading } =
    useGetDeFiPoolsQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: stat = {}, isLoading: isStatLoading } = useDeFiPoolsStat();

  const isLoading = poolsIsLoading || isStatLoading;

  const tokensInfo = getTokensInfo();

  const filteredPools = useMemo(
    () =>
      allPools.filter(pool => {
        let cond = true;

        if (filterLst.length) {
          cond &&= pool.tokensAggregated?.some(({ symbol }) =>
            filterLst.includes(symbol),
          );
        }

        if (filterLrt.length) {
          cond &&= pool.tokensAggregated?.some(({ symbol }) =>
            filterLrt.includes(symbol as TInceptionToken),
          );
        }

        if (filterNetworks.length) {
          cond &&= pool.chains?.some(({ chainId }) =>
            filterNetworks.includes(chainId),
          );
        }

        if (filterCategories.length) {
          const inceptionToken = getInceptionToken(pool);

          if (inceptionToken) {
            const token = getNativeToken(
              inceptionToken?.symbol as TInceptionToken,
            );
            cond &&= filterCategories.includes(tokensInfo[token].category);
          }
        }

        if (filterSearch) {
          const normalizedSearch = filterSearch.toLowerCase();

          cond &&= pool.tokensAggregated?.some(({ symbol }) =>
            symbol.toLowerCase().includes(normalizedSearch),
          );
        }

        return cond;
      }),
    [
      allPools,
      filterLst,
      filterLrt,
      filterNetworks,
      filterCategories,
      filterSearch,
      tokensInfo,
    ],
  );

  const sortedPools = useMemo(() => {
    switch (sortKey) {
      case 'apr':
        return sortByApr(filteredPools, stat);
      case 'tvl':
        return sortByTvl(filteredPools, stat);
      case 'order':
        return sortByOrder(filteredPools);
      default:
        return filteredPools;
    }
  }, [filteredPools, sortKey, stat]);

  return {
    pools: sortOrder === 'asc' ? sortedPools : sortedPools.reverse(),
    isLoading,
  };
}

function sortByApr(pools: TDeFiPoolData[], stat: IGetDefiPoolsStatData) {
  return pools.sort((a, b) => {
    const { apr: aprA = ZERO } = stat[a.lamaId] || {};
    const { apr: aprB = ZERO } = stat[b.lamaId] || {};

    return aprA.comparedTo(aprB);
  });
}

function sortByTvl(pools: TDeFiPoolData[], stat: IGetDefiPoolsStatData) {
  return pools.sort((a, b) => {
    const { tvl: tvlA = ZERO } = stat[a.lamaId] || {};
    const { tvl: tvlB = ZERO } = stat[b.lamaId] || {};

    return tvlA.comparedTo(tvlB);
  });
}

function sortByOrder(pools: TDeFiPoolData[]) {
  return [...pools].sort((a, b) => a.order - b.order);
}
