import { useEffect } from 'react';
import BigNumber from 'bignumber.js';

import { TInceptionToken } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { useBridgeApproveMutation } from 'modules/bridge/actions/bridgeApprove';
import { useGetBridgeAllowanceQuery } from 'modules/bridge/actions/getBridgeAllowance';
import { BRIDGE_APPROVE_CACHE_KEY } from 'modules/bridge/const';
import { ZERO } from 'modules/common/const';
import { useTxReceipt } from 'modules/common/hooks/useTxReceipt';

interface IUseApproveStatusArgs {
  amount: string;
  token: TInceptionToken;
}

interface IUseApproveStatus {
  isSuccess: boolean;
  isLoading: boolean;
}

export function useApproveStatus({
  amount,
  token,
}: IUseApproveStatusArgs): IUseApproveStatus {
  const { isConnected } = useProviderConnect();

  const {
    data: allowanceData = ZERO,
    isLoading: isAllowanceLoading,
    refetch,
  } = useGetBridgeAllowanceQuery(token, {
    skip: !isConnected,
  });

  const [, { isLoading: isApproveDataLoading, data: approveData, reset }] =
    useBridgeApproveMutation({
      fixedCacheKey: BRIDGE_APPROVE_CACHE_KEY,
    });

  const { isLoading: isApproveTxLoading, isSuccessful } = useTxReceipt(
    approveData?.transactionHash,
  );

  const isAlreadyAllowed = allowanceData.isGreaterThanOrEqualTo(
    new BigNumber(amount),
  );

  const isLoading =
    isApproveDataLoading || isApproveTxLoading || isAllowanceLoading;

  useEffect(() => {
    if (isSuccessful) {
      void refetch();
    }
  }, [isSuccessful, refetch]);

  useEffect(() => reset(), [amount, reset]);

  return { isSuccess: isAlreadyAllowed, isLoading };
}
