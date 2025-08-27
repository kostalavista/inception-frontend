import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getBridgeContract } from './contract';
import { TWriteProvider } from './types';
import { encodeTransactionReceipt } from './utils/encodeTransactionReceipt';
import { getReadProvider } from './utils/getReadProvider';

interface BridgeWithdrawArgs {
  provider: TWriteProvider;
  fromChainId: EEthereumNetworkId;
  txHash: string;
  rawPayload: string;
  newSignature: string;
}

/**
 * Bridge withdraw
 */
export async function bridgeWithdraw({
  provider,
  fromChainId,
  txHash,
  rawPayload,
  newSignature,
}: BridgeWithdrawArgs): Promise<IWeb3SendResult> {
  const bridgeContract = getBridgeContract(provider);

  const readProvider = await getReadProvider(fromChainId);

  const web3 = readProvider.getWeb3();

  const receipt = await web3.eth.getTransactionReceipt(txHash);

  const rawReceipt = encodeTransactionReceipt(receipt);

  const data = bridgeContract.methods
    .withdraw(rawPayload, rawReceipt, newSignature)
    .encodeABI();

  return provider.sendTransactionAsync(
    provider.currentAccount,
    bridgeContract.options.address,
    {
      data,
      estimate: true,
      estimateFee: true,
      gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
    },
  );
}
