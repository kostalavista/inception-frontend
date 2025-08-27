import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getBaseToken,
  getInceptionToken,
  getNativeToken,
  ITokenPoint,
  TTokenToRestake,
} from 'modules/api';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import {
  defaultLrtAPRs,
  useGetLrtAPRQuery,
} from 'modules/common/actions/getLrtAPR';
import {
  defaultLstAPRs,
  useGetLstAPRQuery,
} from 'modules/common/actions/getLstAPR';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME,
  ACTION_CACHE_TIME_LONG,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { useLiquidTokenBalances } from 'modules/common/hooks/useLiquidTokenBalances';
import { getTokensInfo, ITokenInfo } from 'modules/common/utils/getTokenInfo';
import { getTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { useGetTVLQuery } from 'modules/dashboard/actions/getTVL';
import { useAvailableLrt } from 'modules/investor';
import { useGetTokenPointsQuery } from 'modules/restaking/actions/getTokenPoints';
import {
  IRestakingFiltersSlice,
  selectRestakingFilters,
} from 'modules/restaking/store/restakingFilters';
import { OSortKey } from 'modules/restaking/types';

interface IToken extends ITokenInfo {
  token: TTokenToRestake;
  tvl: BigNumber;
  apr: BigNumber;
  balance: BigNumber;
  points?: ITokenPoint[];
  chainId: EEthereumNetworkId[];
}

interface IUseRestakingListResult {
  isLoading: boolean;
  data: IToken[];
}

export function useRestakingList(): IUseRestakingListResult {
  const filters = useSelector(selectRestakingFilters);
  const tokens = useAvailableLrt();

  const { isLoading: isBalancesLoading, ...tokensBalance } =
    useLiquidTokenBalances();

  const { data: ratio = TOKENS_RATIO_EMPTY_RESULT, isLoading: isRatioLoading } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    });

  const { data: tvlData, isLoading: isTvlLoading } = useGetTVLQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const { data: lstAprs = defaultLstAPRs, isLoading: isLstAPRLoading } =
    useGetLstAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: lrtAprs = defaultLrtAPRs, isLoading: isLrtAPRLoading } =
    useGetLrtAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const { data: tokenPoints = [], isLoading: isTokenPointsLoading } =
    useGetTokenPointsQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const tokensInfo = getTokensInfo();

  const isLoading =
    isRatioLoading ||
    isTvlLoading ||
    isLstAPRLoading ||
    isLrtAPRLoading ||
    isBaseTokensPriceLoading ||
    isBalancesLoading ||
    isTokenPointsLoading;

  const data = tokens.reduce((acc, token) => {
    const nativeToken = getNativeToken(token);

    if (!availableTokens[nativeToken]) return acc;

    const baseToken = getBaseToken(token);
    const tvlInUsd = (tvlData?.[token] ?? ZERO)
      .div(ratio[token])
      .div(ratio[nativeToken])
      .multipliedBy(baseTokenPrice[baseToken]);

    const points = tokenPoints.find(
      item => item.token === token && item.chainId === ETH_NETWORK_BY_ENV,
    );

    const lrtApr = lrtAprs[token];
    const lstApr = lstAprs[nativeToken];

    const apr = lrtApr.isLessThan(lstApr) ? lstApr : lrtApr;

    const tokenObject: IToken = {
      token: nativeToken,
      tvl: tvlInUsd,
      apr,
      balance: tokensBalance[nativeToken],
      points: points?.points,
      chainId: getTokenNetworks(token),
      ...tokensInfo[nativeToken],
    };

    if (filter(tokenObject, filters)) {
      acc.push(tokenObject);
    }

    return acc;
  }, [] as IToken[]);

  const restakingList = useMemo(() => {
    switch (filters.sortKey) {
      case OSortKey.apr:
        return data.sort((a, b) => (a.apr.isLessThan(b.apr) ? -1 : 1));
      case OSortKey.tvl:
        return data.sort((a, b) => (a.tvl.isLessThan(b.tvl) ? -1 : 1));
      default:
        return data;
    }
  }, [data, filters.sortKey]);

  return {
    data: filters.sortOrder === 'asc' ? restakingList : restakingList.reverse(),
    isLoading,
  };
}

function filter(token: IToken, filters: IRestakingFiltersSlice): boolean {
  const inceptionToken = getInceptionToken(token.token);

  let cond = true;

  if (filters.categories.length) {
    cond &&= filters.categories.includes(token.category);
  }

  if (filters.types.length) {
    cond &&= filters.types.includes(token.type);
  }

  if (filters.restakingTokens.length) {
    cond &&= filters.restakingTokens.includes(token.token);
  }

  if (filters.protocols.length) {
    cond &&= filters.protocols.some(protocol =>
      token.protocols.includes(protocol),
    );
  }

  if (filters.networks.length) {
    const networksConfig = getTokenNetworks(inceptionToken);

    cond &&= filters.networks.some(chainId => networksConfig.includes(chainId));
  }

  if (filters.search) {
    const normalizedSearch = filters.search.toLowerCase();

    cond &&=
      inceptionToken.toLowerCase().includes(normalizedSearch) ||
      token.token.toLowerCase().includes(normalizedSearch);
  }

  return cond;
}
