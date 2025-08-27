import { SerializedError } from '@reduxjs/toolkit';
import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
import BigNumber from 'bignumber.js';
import { useDebounce } from 'use-debounce';

import { getTokenAddress, IGetEnsoQuoteResult } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { ZERO } from 'modules/common/const';
import { useGetEnsoQuoteQuery } from 'modules/restaking/actions/getEnsoQuote';

import { RestakeFormValues } from '../types';
import { useIsExternalProvider } from './useIsExternalProvider';

interface IUseEnsoQuote {
  ensoQuote: IGetEnsoQuoteResult | null;
  isLoading: boolean;
  error?: FetchBaseQueryError | SerializedError;
}

const DEBOUNCE_DELAY = 200;

export function useEnsoQuote(params: RestakeFormValues): IUseEnsoQuote {
  const [
    {
      fromChainId,
      toChainId,
      tokenAddress,
      inceptionToken,
      amount: amountString,
      slippage: slippageString,
    },
  ] = useDebounce(params, DEBOUNCE_DELAY, {
    equalityFn: (left, right) => JSON.stringify(left) === JSON.stringify(right),
  });

  const amount = amountString ? new BigNumber(amountString) : ZERO;
  const slippage = slippageString ? new BigNumber(slippageString) : ZERO;

  const inceptionTokenAddress = getTokenAddress(toChainId, inceptionToken);

  const isExternalProvider = useIsExternalProvider({
    tokenAddress,
    inceptionToken,
  });

  const { isConnected } = useProviderConnect();
  const skip = !isExternalProvider || amount.isZero() || !isConnected;

  const { data, isFetching, error } = useGetEnsoQuoteQuery(
    {
      fromChain: fromChainId,
      toChain: toChainId,
      fromToken: tokenAddress,
      toToken: inceptionTokenAddress,
      amount,
      slippage,
    },
    {
      skip,
    },
  );

  return {
    ensoQuote: !data || error || skip ? null : data,
    isLoading: isFetching,
    error,
  };
}
