import { IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ETH_GAS_LIMIT_MULTIPLIER } from '../const';
import { TWriteProvider } from '../types';
import { convertToWei } from '../utils/convertToWei';
import { getGenesisPoolContract } from './contract';

interface IDepositArgs {
  amount: BigNumber.Value;
  provider: TWriteProvider;
}

export function genesisDeposit({
  provider,
  amount,
}: IDepositArgs): Promise<IWeb3SendResult> {
  const contract = getGenesisPoolContract(provider);
  const weiAmount = convertToWei(amount);

  const txn = contract.methods.stake();

  return provider.sendTransactionAsync(
    provider.currentAccount,
    contract.options.address,
    {
      data: txn.encodeABI(),
      estimate: true,
      estimateFee: true,
      gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
      value: weiAmount,
    },
  );
}
