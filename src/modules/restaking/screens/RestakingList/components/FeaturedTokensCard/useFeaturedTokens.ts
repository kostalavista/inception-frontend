import { useMemo } from 'react';
import BigNumber from 'bignumber.js';

import { getInceptionToken, ITokenPoint, TTokenToRestake } from 'modules/api';
import {
  defaultLrtAPRs,
  useGetLrtAPRQuery,
} from 'modules/common/actions/getLrtAPR';
import {
  defaultLstAPRs,
  useGetLstAPRQuery,
} from 'modules/common/actions/getLstAPR';
import {
  ACTION_CACHE_TIME_LONG,
  ETH_NETWORK_BY_ENV,
} from 'modules/common/const';
import { useGetFeaturedTokensQuery } from 'modules/restaking/actions/getFeaturedTokens';
import { useGetTokenPointsQuery } from 'modules/restaking/actions/getTokenPoints';

interface IToken {
  token: TTokenToRestake;
  apr: BigNumber;
  points?: ITokenPoint[];
}

interface IUseFeaturedTokens {
  isLoading: boolean;
  data: IToken[];
}

export function useFeaturedTokens(): IUseFeaturedTokens {
  const { data: tokens = [], isLoading: isTokensLoading } =
    useGetFeaturedTokensQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: lstAprs = defaultLstAPRs, isLoading: isLstAPRLoading } =
    useGetLstAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: lrtAprs = defaultLrtAPRs, isLoading: isLrtAPRLoading } =
    useGetLrtAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: tokenPoints = [], isLoading: isTokenPointsLoading } =
    useGetTokenPointsQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const isLoading =
    isTokensLoading ||
    isLstAPRLoading ||
    isLrtAPRLoading ||
    isTokenPointsLoading;

  const data = useMemo(
    () =>
      tokens.slice(0, 3).reduce((acc, token) => {
        const inceptionToken = getInceptionToken(token);
        const points = tokenPoints.find(
          item =>
            item.token === inceptionToken &&
            item.chainId === ETH_NETWORK_BY_ENV,
        );

        const apr = lrtAprs[inceptionToken].isZero()
          ? lstAprs[token]
          : lrtAprs[inceptionToken];

        acc.push({
          token,
          apr,
          points: points?.points,
        } as IToken);

        return acc;
      }, [] as IToken[]),
    [lrtAprs, lstAprs, tokenPoints, tokens],
  );

  return { data, isLoading };
}
