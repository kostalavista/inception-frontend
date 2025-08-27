import { IGetDefiPoolsStatData } from 'modules/api';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { useGetDeFiPoolsQuery } from 'modules/defi/actions/getDeFiPools';
import { useGetDeFiPoolStatQuery } from 'modules/defi/actions/getDeFiPoolStat';

interface IUseDeFiPoolsData {
  data: IGetDefiPoolsStatData;
  isLoading: boolean;
}

export function useDeFiPoolsStat(): IUseDeFiPoolsData {
  const { data: pools = [], isLoading: isPoolsLoading } = useGetDeFiPoolsQuery(
    undefined,
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    },
  );

  const lamaIds = pools.map(pool => pool.lamaId).filter(Boolean);

  const { data = {}, isLoading: isStatLoading } = useGetDeFiPoolStatQuery(
    lamaIds,
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
      skip: isPoolsLoading || !lamaIds.length,
    },
  );

  return { data, isLoading: isPoolsLoading || isStatLoading };
}
