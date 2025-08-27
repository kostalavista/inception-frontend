import { IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getVaultContract } from './contract';
import { genesisDepositWithReferral } from './genesis/genesisDepositWithReferral';
import { OTokenToRestake, TTokenToRestake, TWriteProvider } from './types';
import { convertCode } from './utils/convertCode';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { convertToWei } from './utils/convertToWei';
import { getInceptionToken } from './utils/getTokenPair';

interface IDepositArgs {
  amount: BigNumber.Value;
  token: TTokenToRestake;
  provider: TWriteProvider;
  code: string;
}

/**
 * Deposit liquid token to the vault with referral code.
 *
 * @returns  two promises: one for the transaction hash and one for the receipt
 */
export async function depositWithReferral({
  provider,
  amount,
  token,
  code,
}: IDepositArgs): Promise<IWeb3SendResult> {
  const inceptionToken = getInceptionToken(token);
  const isHomechain = isTokenHomechain(provider.currentChain, inceptionToken);

  if (isHomechain && token === OTokenToRestake.ETH) {
    return genesisDepositWithReferral({ provider, amount, code });
  }

  const { currentAccount } = provider;

  const isOmniVault = !isHomechain;

  const vaultContract = getVaultContract(provider, token, isOmniVault);
  const hexAmount = convertNumberToHex(amount);
  const weiAmount = convertToWei(amount);

  const {
    options: { address },
  } = vaultContract;

  const normalizedCode = convertCode(code);

  const inputs = isOmniVault
    ? [currentAccount, normalizedCode]
    : [hexAmount, currentAccount, normalizedCode];

  const txn = vaultContract.methods.depositWithReferral(...inputs);

  return provider.sendTransactionAsync(currentAccount, address, {
    data: txn.encodeABI(),
    estimate: true,
    estimateFee: true,
    gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
    value: isOmniVault ? weiAmount : undefined,
  });
}
