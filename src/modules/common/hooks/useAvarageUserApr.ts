import { useMemo } from 'react';
import BigNumber from 'bignumber.js';

import { getInceptionToken, OTokenToRestake } from 'modules/api';

import { defaultLrtAPRs, useGetLrtAPRQuery } from '../actions/getLrtAPR';
import { defaultLstAPRs, useGetLstAPRQuery } from '../actions/getLstAPR';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from '../actions/getTokensRatio';
import { ACTION_CACHE_TIME, ACTION_CACHE_TIME_LONG, ZERO } from '../const';
import { availableTokens } from '../featureConfig';
import { getWeightedAverage } from '../utils/getWeightedAverage';
import { useLiquidTokenBalances } from './useLiquidTokenBalances';
import { useRestakedBalances } from './useRestakedBalances';

const filteredTokens = Object.values(OTokenToRestake).filter(
  token => availableTokens[token],
);

interface IAvarageUserApr {
  avgApr: BigNumber;
  avgLrtApr: BigNumber;
  avgLstApr: BigNumber;
  isLoading: boolean;
}

export function useAvarageUserApr(): IAvarageUserApr {
  const { data: ratio = TOKENS_RATIO_EMPTY_RESULT, isLoading: isRatioLoading } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    });

  const { isLoading: isLstBalancesLoading, ...lstBalances } =
    useLiquidTokenBalances();
  const { isLoading: isLrtBalancesLoading, ...lrtBalances } =
    useRestakedBalances();

  const { data: lstAprs = defaultLstAPRs, isLoading: isLstAprLoading } =
    useGetLstAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: lrtAprs = defaultLrtAPRs, isLoading: isLrtAPRLoading } =
    useGetLrtAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const lstWeights = useMemo(() => {
    const APRsWeights = filteredTokens.map<[BigNumber, BigNumber]>(token => {
      return [lstAprs[token], lstBalances[token].dividedBy(ratio[token])];
    });

    return APRsWeights.filter(
      ([apr, balance]) => !balance.isZero() && !apr.isZero(),
    );
  }, [lstBalances, lstAprs, ratio]);

  const lrtWeights = useMemo(() => {
    const APRsWeights = filteredTokens.map<[BigNumber, BigNumber]>(token => {
      const inceptionToken = getInceptionToken(token);
      const balance = Object.values(lrtBalances[inceptionToken]).reduce(
        (acc, curr) => acc.plus(curr),
        ZERO,
      );

      const apr = lrtAprs[inceptionToken];

      return [
        apr.isZero() ? apr : apr.minus(lstAprs[token]),
        balance.dividedBy(ratio[inceptionToken]),
      ];
    });

    return APRsWeights.filter(
      ([apr, balance]) => !balance.isZero() && !apr.isZero(),
    );
  }, [lrtBalances, lstAprs, lrtAprs, ratio]);

  const avgLstApr = useMemo(() => getWeightedAverage(lstWeights), [lstWeights]);
  const avgLrtApr = useMemo(() => getWeightedAverage(lrtWeights), [lrtWeights]);
  const avgApr = useMemo(
    () => getWeightedAverage([...lstWeights, ...lrtWeights]),
    [lstWeights, lrtWeights],
  );

  return {
    avgApr,
    avgLstApr,
    avgLrtApr,
    isLoading:
      isRatioLoading ||
      isLstAprLoading ||
      isLrtAPRLoading ||
      isLstBalancesLoading ||
      isLrtBalancesLoading,
  };
}
