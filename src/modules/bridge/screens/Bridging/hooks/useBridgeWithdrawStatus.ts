import { useSelector } from 'react-redux';

import { useBridgeWithdrawMutation } from 'modules/bridge/actions/bridgeWithdraw';
import { BRIDGE_WITHDRAW_CACHE_KEY } from 'modules/bridge/const';
import { selectBridge } from 'modules/bridge/store/bridge';
import { useTxReceipt } from 'modules/common/hooks/useTxReceipt';

interface IUseBridgeWithdrawStatus {
  isSuccess: boolean;
  isLoading: boolean;
  txh?: string;
  reset: () => void;
}

export function useBridgeWithdrawStatus(): IUseBridgeWithdrawStatus {
  const bridgeState = useSelector(selectBridge);

  const [, { isLoading: isWithdrawDataLoading, data: withdrawData, reset }] =
    useBridgeWithdrawMutation({
      fixedCacheKey: BRIDGE_WITHDRAW_CACHE_KEY,
    });

  const { isLoading: isWithdrawTxLoading, isSuccessful } = useTxReceipt(
    withdrawData?.transactionHash,
    bridgeState.toChainId,
  );

  const isLoading = isWithdrawDataLoading || isWithdrawTxLoading;

  return {
    isSuccess: isSuccessful,
    isLoading,
    txh: withdrawData?.transactionHash,
    reset,
  };
}
