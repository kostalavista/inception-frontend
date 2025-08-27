import { IWeb3SendResult } from '@ankr.com/provider';
import { ISendOptions } from '@ankr.com/provider/src/providerManager/providers/Web3KeyWriteProvider';
import BigNumber from 'bignumber.js';

import { ETH_GAS_LIMIT_MULTIPLIER } from 'modules/api/sdk/const';

import { IEnsoTransactionRequest, TWriteProvider } from './types';

export function sendEnsoTransaction(
  provider: TWriteProvider,
  transactionRequest: IEnsoTransactionRequest,
): Promise<IWeb3SendResult> {
  const options: ISendOptions = {
    data: transactionRequest.data,
    estimateFee: true,
  };

  if (transactionRequest.value !== '0') {
    options.value = transactionRequest.value;
  }

  if (transactionRequest.gasLimit !== '0') {
    options.gasLimit = new BigNumber(transactionRequest.gasLimit)
      .multipliedBy(ETH_GAS_LIMIT_MULTIPLIER)
      .integerValue()
      .toString();
  } else {
    options.estimate = true;
  }

  return provider.sendTransactionAsync(
    transactionRequest.from,
    transactionRequest.to,
    options,
  );
}
