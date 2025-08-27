import { IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getVaultContract } from './contract';
import { genesisDeposit } from './genesis/genesisDeposit';
import { OTokenToRestake, TTokenToRestake, TWriteProvider } from './types';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { convertToWei } from './utils/convertToWei';
import { getInceptionToken } from './utils/getTokenPair';

interface IDepositArgs {
  /** amount to deposit */
  amount: BigNumber.Value;
  token: TTokenToRestake;
  /** Ethereum provider */
  provider: TWriteProvider;
}

/**
 * Deposit liquid token to the vault.
 *
 * @returns  two promises: one for the transaction hash and one for the receipt
 */
export async function deposit({
  provider,
  amount,
  token,
}: IDepositArgs): Promise<IWeb3SendResult> {
  const inceptionToken = getInceptionToken(token);
  const isHomechain = isTokenHomechain(provider.currentChain, inceptionToken);

  if (isHomechain && token === OTokenToRestake.ETH) {
    return genesisDeposit({ provider, amount });
  }

  const { currentAccount } = provider;

  const isOmniVault = !isHomechain;

  const vaultContract = getVaultContract(provider, token, isOmniVault);
  const hexAmount = convertNumberToHex(amount);
  const weiAmount = convertToWei(amount);

  const {
    options: { address },
  } = vaultContract;

  const inputs = isOmniVault ? [currentAccount] : [hexAmount, currentAccount];

  const txn = vaultContract.methods.deposit(...inputs);

  return provider.sendTransactionAsync(currentAccount, address, {
    data: txn.encodeABI(),
    estimate: true,
    estimateFee: true,
    gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
    value: isOmniVault ? weiAmount : undefined,
  });
}
