import { useCallback, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { skipToken } from '@reduxjs/toolkit/dist/query';
import BigNumber from 'bignumber.js';

import { getBaseToken, getTokenToRestakeByAddress } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import { useGetErc20BalanceQuery } from 'modules/common/actions/getErc20Balance';
import { useGetExternalTokenPriceInUsdQuery } from 'modules/common/actions/getExternalTokenPriceInUsd';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES_SHORT,
  ZERO,
} from 'modules/common/const';
import {
  TUseValidateAmount,
  useValidateAmount,
} from 'modules/common/hooks/useValidateAmount';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';
import { t } from 'modules/i18n';
import { MIN_RESTAKING_AMOUNT } from 'modules/restaking/const';

import { RestakeFormValues } from '../types';

interface IUseRestakingFormInput {
  balance?: BigNumber;
  amountUSD: string;
  onMaxClick: VoidFunction;
  validate: TUseValidateAmount;
  isLoading: boolean;
  isMinAmountReached: boolean;
}

export const useRestakeAmountInput = (): IUseRestakingFormInput => {
  const { isConnected } = useProviderConnect();
  const { watch, setValue } = useFormContext<RestakeFormValues>();

  const [tokenAddress, amount, fromChainId] = watch([
    'tokenAddress',
    'amount',
    'fromChainId',
  ]);

  const tokenToRestake = getTokenToRestakeByAddress(tokenAddress);
  const isNativeToken = isNativeTokenValid(tokenToRestake);

  const { data: balance = ZERO, isFetching: isLoading } =
    useGetErc20BalanceQuery(
      { tokenAddress, chainId: fromChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !isConnected,
      },
    );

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

  const { data: extraTokenPrice = ZERO, isLoading: isExtraTokenPriceLoading } =
    useGetExternalTokenPriceInUsdQuery(
      tokenToRestake && !isNativeToken ? tokenToRestake : skipToken,
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      },
    );

  const validate = useValidateAmount({
    balance,
    isRequired: true,
    isConnected,
  });

  const handleMaxClick = useCallback(() => {
    const amount = balance.toFixed();

    setValue('amount', amount, {
      shouldValidate: true,
    });
  }, [balance, setValue]);

  const nativeAmountUSD = useMemo(() => {
    if (isBaseTokensPriceLoading || isRatioLoading || !amount || !isNativeToken)
      return ZERO;

    const token = tokenToRestake;

    const baseToken = getBaseToken(token);

    return new BigNumber(amount)
      .dividedBy(ratio[token])
      .multipliedBy(baseTokenPrice[baseToken]);
  }, [
    isBaseTokensPriceLoading,
    isRatioLoading,
    amount,
    tokenToRestake,
    ratio,
    isNativeToken,
    baseTokenPrice,
  ]);

  const extraTokenAmountUSD = useMemo(() => {
    if (isNativeToken || !amount || isExtraTokenPriceLoading) return ZERO;

    return new BigNumber(amount).multipliedBy(extraTokenPrice);
  }, [isNativeToken, isExtraTokenPriceLoading, extraTokenPrice, amount]);

  const amountUSD = useMemo(() => {
    const amount = isNativeToken ? nativeAmountUSD : extraTokenAmountUSD;

    return t('unit.usd-value', {
      value: amount.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
    });
  }, [isNativeToken, extraTokenAmountUSD, nativeAmountUSD]);

  const isMinAmountReached = useMemo(() => {
    const amountUSD = isNativeToken ? nativeAmountUSD : extraTokenAmountUSD;
    const minAmountUSD = MIN_RESTAKING_AMOUNT.multipliedBy(baseTokenPrice.ETH);
    const isReached = amountUSD.isGreaterThanOrEqualTo(minAmountUSD);

    setValue('isMinAmountReached', isReached);
    return isReached;
  }, [
    isNativeToken,
    extraTokenAmountUSD,
    nativeAmountUSD,
    baseTokenPrice.ETH,
    setValue,
  ]);

  return {
    balance,
    amountUSD,
    onMaxClick: handleMaxClick,
    validate,
    isLoading,
    isMinAmountReached,
  };
};
