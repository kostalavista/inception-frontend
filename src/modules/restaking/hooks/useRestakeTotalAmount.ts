import { useMemo } from 'react';
import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken, OBaseToken } from 'modules/api';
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
  ERC20_TOKEN_DECIMALS,
  ZERO,
} from 'modules/common/const';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';
import { useIsExternalProvider } from 'modules/restaking/hooks/useIsExternalProvider';

import { useGetDepositBonusQuery } from '../actions/getDepositBonus';
import { RestakeFormValues } from '../types';
import { useRestakeRatio } from './useRestakeRatio';

interface IUseRestakeTotalAmount {
  inputAmount: BigNumber;
  totalAmount: BigNumber;
  bonusAmount: BigNumber;
  bonusAmountPrc: BigNumber;
  ethAmount: BigNumber;
  isLoading: boolean;
}

export function useRestakeTotalAmount(
  params: RestakeFormValues,
): IUseRestakeTotalAmount {
  const { ratio, isLoading: isRatioLoading } = useRestakeRatio(params);
  const {
    data: tokensRatio = TOKENS_RATIO_EMPTY_RESULT,
    isLoading: isTokensRatioLoading,
  } = useGetTokensRatioQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const {
    tokenAddress,
    inceptionToken,
    amount: amountString,
    toChainId,
  } = params;

  const nativeToken = getNativeToken(inceptionToken);
  const baseToken = getBaseToken(inceptionToken);

  const { ensoQuote, isLoading: isQuoteLoading } = useEnsoQuote(params);

  const isExternalProvider = useIsExternalProvider({
    tokenAddress,
    inceptionToken,
  });

  const inputBaseAmount = useMemo(() => {
    const convertedAmount = new BigNumber(amountString);

    if (convertedAmount.isZero() || convertedAmount.isNaN()) {
      return ZERO;
    }

    return convertedAmount;
  }, [amountString]);

  const amount = useMemo(() => {
    if (isExternalProvider) {
      return ensoQuote?.toAmount || ZERO;
    }

    return new BigNumber(
      inputBaseAmount.multipliedBy(ratio).toFixed(ERC20_TOKEN_DECIMALS),
    );
  }, [ensoQuote?.toAmount, inputBaseAmount, isExternalProvider, ratio]);

  const { data: bonusAmount = ZERO, isFetching: isBonusLoading } =
    useGetDepositBonusQuery(
      {
        token: inceptionToken,
        amount,
        chainId: toChainId,
      },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      },
    );

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const baseTokenAmount = amount
    .dividedBy(tokensRatio[nativeToken])
    .dividedBy(tokensRatio[inceptionToken]);

  const baseTokenEthRatio = baseTokenPrice[baseToken].div(
    baseTokenPrice[OBaseToken.ETH],
  );

  const ethAmount = baseTokenAmount.multipliedBy(baseTokenEthRatio);

  const bonusAmountPrc = bonusAmount.multipliedBy(100).div(amount);

  return {
    inputAmount: inputBaseAmount,
    totalAmount: amount,
    bonusAmount,
    ethAmount,
    bonusAmountPrc,
    isLoading:
      isRatioLoading ||
      isQuoteLoading ||
      isRatioLoading ||
      isBonusLoading ||
      isTokensRatioLoading ||
      isBaseTokensPriceLoading,
  };
}
