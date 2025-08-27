import { useMemo } from 'react';
import BigNumber from 'bignumber.js';

import {
  getBaseToken,
  getNativeToken,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { useLiquidTokenBalances } from 'modules/common/hooks/useLiquidTokenBalances';
import { useRestakedBalances } from 'modules/common/hooks/useRestakedBalances';

interface IUseBalanceUsdResult {
  lstBalanceUsd: BigNumber;
  lrtBalanceUsd: BigNumber;
  isLoading: boolean;
}

export function useBalanceUsd(): IUseBalanceUsdResult {
  const { isLoading: isLstLoading, ...lstBalances } = useLiquidTokenBalances();
  const { isLoading: isLrtLoading, ...lrtBalances } = useRestakedBalances();

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const { data: ratio = TOKENS_RATIO_EMPTY_RESULT, isLoading: isRatioLoading } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    });

  const lstBalanceUsd = useMemo(
    () =>
      Object.entries(lstBalances).reduce((acc, [key, balance]) => {
        const token = key as TTokenToRestake;
        const baseToken = getBaseToken(token);

        const balanceUsd = baseTokenPrice[baseToken]
          .div(ratio[token])
          .multipliedBy(balance);

        return acc.plus(balanceUsd);
      }, ZERO),
    [lstBalances, baseTokenPrice, ratio],
  );

  const lrtBalanceUsd = useMemo(
    () =>
      Object.keys(lrtBalances).reduce((acc, key) => {
        const token = key as TInceptionToken;
        const nativeToken = getNativeToken(token);
        const baseToken = getBaseToken(token);

        const restakedBalance = Object.values(lrtBalances[token]).reduce(
          (acc, curr) => acc.plus(curr),
          ZERO,
        );
        const nativeRatio = ratio[nativeToken];
        const restakedRatio = ratio[token];

        const balanceUsd = restakedBalance
          .dividedBy(restakedRatio)
          .dividedBy(nativeRatio)
          .multipliedBy(baseTokenPrice[baseToken]);

        return acc.plus(balanceUsd);
      }, ZERO),
    [lrtBalances, baseTokenPrice, ratio],
  );

  const isLoading =
    isLstLoading || isLrtLoading || isBaseTokensPriceLoading || isRatioLoading;

  return {
    isLoading,
    lstBalanceUsd,
    lrtBalanceUsd,
  };
}
