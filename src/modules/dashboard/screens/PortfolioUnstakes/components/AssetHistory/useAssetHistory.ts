import { useMemo } from 'react';

import {
  IHistoryEvent,
  TTokenToRestake,
  UNSTAKE_EVENT_NAME,
} from 'modules/api';
import { GENESIS_UNSTAKE_EVENT_NAME } from 'modules/api/sdk/genesis/const';
import {
  ACTION_CACHE_TIME,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { useGetHistoryQuery } from 'modules/dashboard/actions/getHistory';
import { useGetIsAbleToClaimQuery } from 'modules/dashboard/actions/getIsAbleToClaim';
import {
  defaultPendingUnstakes,
  useGetPendingUnstakesQuery,
} from 'modules/dashboard/actions/getPendingUnstakes';

interface IHistory extends IHistoryEvent {
  isPending: boolean;
}

interface IAssetHistory {
  history: IHistory[];
  isLoading: boolean;
}

interface IAssetHistoryProps {
  token: TTokenToRestake;
  isActive: boolean;
}

export function useAssetHistory({
  token,
  isActive,
}: IAssetHistoryProps): IAssetHistory {
  const {
    data: pendingUnstakes = defaultPendingUnstakes,
    isLoading: isPendingUnstakesLoading,
  } = useGetPendingUnstakesQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    skip: !isActive,
  });

  const { data: history = [], isLoading: isHistoryLoading } =
    useGetHistoryQuery(
      { token, chainId: ETH_NETWORK_BY_ENV },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !isActive,
      },
    );

  const { data: isAbleToClaim, isFetching: isAbleToClaimLoading } =
    useGetIsAbleToClaimQuery(token, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: !isActive,
    });

  const pendingAmount = pendingUnstakes[token];

  const activeUnstakes = useMemo(() => {
    const unstakeEvents = history.filter(event =>
      [UNSTAKE_EVENT_NAME, GENESIS_UNSTAKE_EVENT_NAME].includes(
        event.eventName,
      ),
    );

    let amount = pendingAmount;

    const events = unstakeEvents.reduce((acc, event) => {
      const { nativeAmount = ZERO } = event.amounts;

      if (amount.isLessThanOrEqualTo(ZERO)) {
        return acc;
      }

      amount = amount.minus(nativeAmount);
      acc.push({ ...event });
      return acc;
    }, [] as IHistoryEvent[]);

    return events.map((event, index) => {
      const claimableCount =
        isAbleToClaim?.pendingCount !== undefined
          ? events.length - isAbleToClaim.pendingCount
          : isAbleToClaim?.claimsCount ?? 0;

      return {
        ...event,
        isPending: Number.isFinite(claimableCount)
          ? events.length - index > claimableCount
          : !isAbleToClaim?.isAble,
      };
    });
  }, [pendingAmount, history, isAbleToClaim]);

  return {
    history: activeUnstakes,
    isLoading:
      isPendingUnstakesLoading || isHistoryLoading || isAbleToClaimLoading,
  };
}
