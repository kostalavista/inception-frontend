import { useEffect } from 'react';
import { skipToken } from '@reduxjs/toolkit/dist/query';
import BigNumber from 'bignumber.js';

import { useProviderConnect } from 'modules/auth';
import { ZERO, ZERO_ADDRESS } from 'modules/common/const';
import { useTxReceipt } from 'modules/common/hooks/useTxReceipt';
import { useApproveMutation } from 'modules/restaking/actions/approve';
import { useGetRestakingAllowanceQuery } from 'modules/restaking/actions/getRestakingAllowance';
import { APPROVE_CACHE_KEY } from 'modules/restaking/const';

import { RestakeFormValues } from '../types';
import { useApproveSpender } from './useApproveSpender';

interface IUseApproveStatus {
  isSuccess: boolean;
  isLoading: boolean;
  skip: boolean;
}

export function useApproveStatus(params: RestakeFormValues): IUseApproveStatus {
  const { isConnected } = useProviderConnect();

  const { tokenAddress, amount } = params;

  const spender = useApproveSpender(params);

  const skip = !isConnected || !spender || tokenAddress === ZERO_ADDRESS;

  const {
    data: allowanceData = ZERO,
    isLoading: isAllowanceLoading,
    refetch,
  } = useGetRestakingAllowanceQuery(
    skip
      ? skipToken
      : {
          tokenAddress,
          spender,
          chainId: params.fromChainId,
        },
  );

  const [, { isLoading: isApproveDataLoading, data: approveData }] =
    useApproveMutation({
      fixedCacheKey: APPROVE_CACHE_KEY,
    });

  const { isLoading: isApproveTxLoading, isSuccessful } = useTxReceipt(
    approveData?.transactionHash,
  );

  const isAlreadyAllowed =
    skip || allowanceData.isGreaterThanOrEqualTo(new BigNumber(amount));

  const isLoading =
    isApproveDataLoading || isApproveTxLoading || isAllowanceLoading;

  useEffect(() => {
    if (isSuccessful) {
      void refetch();
    }
  }, [isSuccessful, refetch]);

  return { isSuccess: isAlreadyAllowed, isLoading, skip };
}
