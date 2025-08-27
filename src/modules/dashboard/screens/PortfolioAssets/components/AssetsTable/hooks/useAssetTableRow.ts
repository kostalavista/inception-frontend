import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken, TInceptionToken } from 'modules/api';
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
import { useGetTokenBalanceQuery } from 'modules/common/actions/getTokenBalance';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME,
  ACTION_CACHE_TIME_LONG,
  ONE,
  ZERO,
} from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { restakingRouteConfig } from 'modules/restaking';

interface IAssetTableRowArgs {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

interface IAssetTableRow {
  apr: BigNumber;
  balance: BigNumber;
  tokenPriceUsd: BigNumber;
  restakeLink: string;
  isLoading: boolean;
}

export function useAssetTableRow({
  token,
  chainId,
}: IAssetTableRowArgs): IAssetTableRow {
  const nativeToken = getNativeToken(token);
  const baseToken = getBaseToken(token);

  const { data: lstAprs = defaultLstAPRs, isLoading: isAprLoading } =
    useGetLstAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: lrtAprs = defaultLrtAPRs, isLoading: isLrtAPRLoading } =
    useGetLrtAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const apr = lstAprs[nativeToken];
  const restakedApr = lrtAprs[token];

  const restakeLink = restakingRouteConfig.restake.generatePath({
    token: nativeToken,
  });

  const { data: balance = ZERO, isLoading: isBalanceLoading } =
    useGetTokenBalanceQuery(
      { token, chainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !availableTokens[nativeToken],
      },
    );

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const {
    data: ratio = TOKENS_RATIO_EMPTY_RESULT,
    isLoading: isTokensRatioLoading,
  } = useGetTokensRatioQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const tokenPriceUsd = ONE.div(ratio[nativeToken])
    .div(ratio[nativeToken])
    .times(baseTokenPrice[baseToken]);

  const isLoading =
    isBalanceLoading ||
    isBaseTokensPriceLoading ||
    isTokensRatioLoading ||
    isAprLoading ||
    isLrtAPRLoading;

  return {
    apr: !restakedApr || restakedApr.isZero() ? apr : restakedApr,
    balance,
    tokenPriceUsd,
    restakeLink,
    isLoading,
  };
}
