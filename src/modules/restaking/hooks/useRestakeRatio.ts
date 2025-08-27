import { useMemo } from 'react';
import BigNumber from 'bignumber.js';

import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';
import { useIsExternalProvider } from 'modules/restaking/hooks/useIsExternalProvider';

import { RestakeFormValues } from '../types';

interface IUseRestakeRatio {
  ratio: BigNumber;
  isLoading: boolean;
}

export function useRestakeRatio(params: RestakeFormValues): IUseRestakeRatio {
  const {
    data: tokensRatio = TOKENS_RATIO_EMPTY_RESULT,
    isLoading: isRatioLoading,
  } = useGetTokensRatioQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });
  const { tokenAddress, inceptionToken } = params;

  const { ensoQuote, isLoading: isQuoteLoading } = useEnsoQuote(params);

  const isExternalProvider = useIsExternalProvider({
    tokenAddress,
    inceptionToken,
  });

  const ratio = useMemo(() => {
    if (isExternalProvider) {
      return !ensoQuote?.toAmount || ensoQuote?.fromAmount?.isZero()
        ? ZERO
        : ensoQuote.toAmount.div(ensoQuote.fromAmount);
    }

    return tokensRatio[inceptionToken];
  }, [ensoQuote, inceptionToken, isExternalProvider, tokensRatio]);

  return {
    ratio,
    isLoading: isQuoteLoading || isRatioLoading,
  };
}
