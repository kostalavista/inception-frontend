import { useMemo } from 'react';

import { useProviderConnect } from 'modules/auth';
import { HUNDRED_PERCENT } from 'modules/common/const';
import { useBalanceUsd } from 'modules/dashboard/hooks/useBalanceUsd';

interface IRestakedRatio {
  restakedPercent: number;
  isLoading: boolean;
  isConnected: boolean;
}

export const useRestakedRatio = (): IRestakedRatio => {
  const { isConnected } = useProviderConnect();
  const { lstBalanceUsd, lrtBalanceUsd, isLoading } = useBalanceUsd();

  const restakedPercent = useMemo(() => {
    const percent = lrtBalanceUsd
      .dividedBy(lstBalanceUsd)
      .multipliedBy(HUNDRED_PERCENT)
      .decimalPlaces(0);

    return !isConnected || percent.isNaN() ? 0 : +percent;
  }, [lstBalanceUsd, lrtBalanceUsd, isConnected]);

  return {
    restakedPercent,
    isConnected,
    isLoading,
  };
};
