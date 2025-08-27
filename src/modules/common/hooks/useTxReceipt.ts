import { useEffect, useState } from 'react';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Milliseconds } from '@ankr.com/utils';
import { skipToken } from '@reduxjs/toolkit/query';

import { useGetTxReceiptQuery } from 'modules/common/actions/getTxReceipt';

const RECEIPT_POLLING_INTERVAL: Milliseconds = 3_000;
const ZERO_POLLING_INTERVAL: Milliseconds = 0;

export interface IUseTxReceipt {
  from?: string;
  blockNumber?: number;
  isSuccessful: boolean;
  isLoading: boolean;
}

export const useTxReceipt = (
  txHash?: string,
  chainId?: EEthereumNetworkId,
): IUseTxReceipt => {
  const [pollingInterval, setPollingInterval] = useState(
    RECEIPT_POLLING_INTERVAL,
  );

  const {
    isFetching: isReceiptLoading,
    data: receipt,
    isError: isReceiptError,
  } = useGetTxReceiptQuery(txHash ? { txHash, chainId } : skipToken, {
    pollingInterval,
  });

  const { status, from, blockNumber } = receipt || {};

  const isSuccessful = status === true;

  const isLoading =
    (!isSuccessful && !isReceiptError && !!txHash) || isReceiptLoading;

  const shouldStopPolling = isSuccessful || isReceiptError;

  useEffect(() => {
    if (shouldStopPolling) {
      setPollingInterval(ZERO_POLLING_INTERVAL);
    }
  }, [shouldStopPolling]);

  return {
    from,
    blockNumber,
    isSuccessful,
    isLoading,
  };
};
