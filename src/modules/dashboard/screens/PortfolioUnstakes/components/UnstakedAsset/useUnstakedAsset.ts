import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Days } from '@ankr.com/utils';
import BigNumber from 'bignumber.js';
import intervalToDuration from 'date-fns/intervalToDuration';

import { getBaseToken, OBaseToken, TTokenToRestake } from 'modules/api';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME,
  ETH_NETWORK_BY_ENV,
  TOTAL_ETH_UNSTAKING_PERIOD,
  TOTAL_UNSTAKING_PERIOD,
} from 'modules/common/const';
import { useClaimMutation } from 'modules/dashboard/actions/claim';
import { useGetIsAbleToClaimQuery } from 'modules/dashboard/actions/getIsAbleToClaim';
import { useGetLastUnstakeDateQuery } from 'modules/dashboard/actions/getLastUnstakeDate';
import {
  defaultPendingUnstakes,
  useGetPendingUnstakesQuery,
} from 'modules/dashboard/actions/getPendingUnstakes';
import { dashboardRouteConfig } from 'modules/dashboard/dashboardRouteConfig';

const CLAIM_CACHE_KEY = 'claim';

const MIN_UNSTAKING_PERIOD: Days = 1;
const ZERO_DAYS = 0;

interface IUnstakedAsset {
  isAbleToClaim: boolean;
  isAbleToClaimLoading: boolean;
  isClaimLoading: boolean;
  isLastUnstakeDateLoading: boolean;
  isHistoryShown: boolean;
  lastUnstakeDate?: Date;
  amount: BigNumber;
  usdAmount: BigNumber;
  isUsdAmountLoading: boolean;
  unstakingPeriod: number;
  onClaimClick: VoidFunction;
  onExpandBtnClick: VoidFunction;
}

export const useUnstakedAsset = (token: TTokenToRestake): IUnstakedAsset => {
  const baseToken = getBaseToken(token);

  const navigate = useNavigate();
  const [isHistoryShown, setIsHistoryShown] = useState(false);

  const {
    data: pendingUnstakes = defaultPendingUnstakes,
    isLoading: isPendingUnstakesLoading,
  } = useGetPendingUnstakesQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const pendingAmount = pendingUnstakes[token];

  const isZeroPendingAmount = pendingAmount.isZero();

  const { data: lastUnstakeDate, isFetching: isLastUnstakeDateLoading } =
    useGetLastUnstakeDateQuery(
      { token, chainId: ETH_NETWORK_BY_ENV },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: isZeroPendingAmount,
      },
    );

  const [claim, { isLoading: isClaimLoading }] = useClaimMutation({
    fixedCacheKey: `${CLAIM_CACHE_KEY}-${token}`,
  });

  const { data: isAbleToClaim, isFetching: isAbleToClaimLoading } =
    useGetIsAbleToClaimQuery(token, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: isZeroPendingAmount,
    });

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const {
    data: ratioData = TOKENS_RATIO_EMPTY_RESULT,
    isFetching: isRatioLoading,
  } = useGetTokensRatioQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    skip: isZeroPendingAmount,
  });

  const handleClaimClick = useCallback(() => {
    void claim(token)
      .unwrap()
      .then(txHash => {
        const claimStatusPath = dashboardRouteConfig.claimStatus.generatePath({
          txHash,
          token,
        });

        navigate(claimStatusPath);
      });
  }, [claim, navigate, token]);

  const toggleHistory = useCallback(() => {
    setIsHistoryShown(prev => !prev);
  }, []);

  const usdAmount = pendingAmount
    .div(ratioData[token])
    .multipliedBy(baseTokenPrice[baseToken]);

  const unstakingPeriod = useMemo(() => {
    const isAlreadyPast = !lastUnstakeDate;

    if (isAlreadyPast) {
      return MIN_UNSTAKING_PERIOD;
    }

    const now = new Date();

    const { days: daysPast = ZERO_DAYS } = intervalToDuration({
      start: now,
      end: lastUnstakeDate,
    });

    const upToDays =
      baseToken === OBaseToken.ETH
        ? TOTAL_ETH_UNSTAKING_PERIOD
        : TOTAL_UNSTAKING_PERIOD;

    const daysLeft = upToDays - daysPast;

    return daysLeft <= ZERO_DAYS ? MIN_UNSTAKING_PERIOD : daysLeft;
  }, [lastUnstakeDate, baseToken]);

  return {
    isAbleToClaim: !!isAbleToClaim?.isAble,
    isAbleToClaimLoading,
    isClaimLoading,
    isLastUnstakeDateLoading,
    isHistoryShown,
    amount: pendingAmount,
    unstakingPeriod,
    usdAmount,
    isUsdAmountLoading:
      isBaseTokensPriceLoading || isRatioLoading || isPendingUnstakesLoading,
    onClaimClick: handleClaimClick,
    onExpandBtnClick: toggleHistory,
  };
};
