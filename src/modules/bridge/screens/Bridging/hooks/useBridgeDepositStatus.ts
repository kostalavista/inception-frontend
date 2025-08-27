import { useSelector } from 'react-redux';
import { skipToken } from '@reduxjs/toolkit/dist/query';

import { useBridgeDepositMutation } from 'modules/bridge/actions/bridgeDeposit';
import { useGetNotarizedDataQuery } from 'modules/bridge/actions/getNotarizedData';
import { BRIDGE_DEPOSIT_CACHE_KEY } from 'modules/bridge/const';
import { selectBridge } from 'modules/bridge/store/bridge';

interface IUseBridgeDepositStatus {
  isSuccess: boolean;
  isLoading: boolean;
  txh?: string;
  reset: () => void;
}

export function useBridgeDepositStatus(): IUseBridgeDepositStatus {
  const bridgeState = useSelector(selectBridge);

  const [, { isLoading: isDepositDataLoading, data: depositData, reset }] =
    useBridgeDepositMutation({
      fixedCacheKey: BRIDGE_DEPOSIT_CACHE_KEY,
    });

  const txHash = depositData?.transactionHash ?? bridgeState.depositTx;

  const {
    isLoading: isNotarizedDataLoading,
    isSuccess: isNotarizedDataSuccess,
  } = useGetNotarizedDataQuery(
    txHash
      ? {
          txHash,
          chainId: bridgeState.fromChainId,
        }
      : skipToken,
  );

  const isLoading = isDepositDataLoading || isNotarizedDataLoading;

  return {
    isSuccess: isNotarizedDataSuccess,
    isLoading,
    txh: txHash,
    reset,
  };
}
