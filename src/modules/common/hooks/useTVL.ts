import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken, TInceptionToken } from 'modules/api';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { useGetTVLQuery } from 'modules/dashboard/actions/getTVL';

import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from '../actions/getBaseTokenPrice';

interface IUseTVL {
  isLoading: boolean;
  tvlUSD: BigNumber;
}

export const useTVL = (): IUseTVL => {
  const { data: tvlData, isLoading: isTvlETHLoading } = useGetTVLQuery(
    undefined,
    { refetchOnMountOrArgChange: ACTION_CACHE_TIME },
  );

  const { data: ratio = TOKENS_RATIO_EMPTY_RESULT, isLoading: isRatioLoading } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    });

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const tvlUSD = tvlData
    ? Object.keys(tvlData).reduce((acc, key) => {
        const token = key as TInceptionToken;

        const nativeToken = getNativeToken(token);
        const baseToken = getBaseToken(token);

        const baseTokenAmount = tvlData[token]
          .dividedBy(ratio[token])
          .dividedBy(ratio[nativeToken]);

        const usd = baseTokenAmount.multipliedBy(baseTokenPrice[baseToken]);

        return acc.plus(usd);
      }, ZERO)
    : ZERO;

  return {
    isLoading: isTvlETHLoading || isBaseTokensPriceLoading || isRatioLoading,
    tvlUSD,
  };
};
