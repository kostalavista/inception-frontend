import { useMemo } from 'react';

import { useProviderConnect } from 'modules/auth';
import { ACTION_CACHE_TIME } from 'modules/common/const';
import { useGetPendingUnstakesQuery } from 'modules/dashboard/actions/getPendingUnstakes';
import { getIsBalancePositive } from 'modules/dashboard/utils/getIsBalancePositive';

interface IUnstakedAssets {
  hasUnstakes: boolean;
  isLoading: boolean;
  pendingUnstakesCount: number;
}

export const useUnstakedAssets = (): IUnstakedAssets => {
  const { isConnected } = useProviderConnect();
  const { data, isLoading } = useGetPendingUnstakesQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    skip: !isConnected,
  });

  const pendingUnstakesCount = useMemo(
    () =>
      Object.values(data || {}).filter(balance => getIsBalancePositive(balance))
        .length,
    [data],
  );

  return {
    hasUnstakes: pendingUnstakesCount > 0,
    isLoading,
    pendingUnstakesCount,
  };
};
