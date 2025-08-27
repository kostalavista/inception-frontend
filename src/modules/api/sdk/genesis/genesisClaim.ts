import { IWeb3SendResult } from '@ankr.com/provider';

import { ETH_GAS_LIMIT_MULTIPLIER } from '../const';
import { TWriteProvider } from '../types';
import { getGenesisPoolContract } from './contract';

export function genesisClaim(
  provider: TWriteProvider,
): Promise<IWeb3SendResult> {
  const contract = getGenesisPoolContract(provider);

  const txn = contract.methods.claimUnstake(provider.currentAccount);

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
