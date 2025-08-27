import { IWeb3SendResult } from '@ankr.com/provider';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getEigenAirdropContract } from './contract';
import { TWriteProvider } from './types';

export async function claimEigenAirdrop(
  provider: TWriteProvider,
): Promise<IWeb3SendResult> {
  const contract = getEigenAirdropContract(provider);

  const txn = contract.methods.claimAirdrop();

  return provider.sendTransactionAsync(
    provider.currentAccount,
    contract.options.address,
    {
      data: txn.encodeABI(),
      estimate: true,
      estimateFee: true,
      gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
    },
  );
}
