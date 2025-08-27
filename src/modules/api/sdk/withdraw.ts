import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { IWeb3ContractTransaction } from 'modules/common/types';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getVaultContract } from './contract';
import { getGenesisWithdrawTxn } from './genesis/getGenesisWithdrawTxn';
import { getContractMethodFee } from './getContractMethodFee';
import {
  OInceptionToken,
  TInceptionToken,
  TWithdrawMethod,
  TWriteProvider,
} from './types';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getReadProvider } from './utils/getReadProvider';

interface IWithdrawArgs {
  provider: TWriteProvider;
  amount: BigNumber;
  token: TInceptionToken;
  method: TWithdrawMethod;
  chainId: EEthereumNetworkId;
}

/**
 * Withdraw tokens from the vault. Also is known as unstake.
 *
 * @param {TProvider} provider - Ethereum provider
 * @param {BigNumber} amount - amount of tokens to withdraw
 * @param {TInceptionToken} token - token to withdraw
 * @return {Promise<IWeb3SendResult>} - transaction object
 */
export async function withdraw({
  provider,
  amount,
  token,
  method,
  chainId,
}: IWithdrawArgs): Promise<IWeb3SendResult> {
  const { currentAccount } = provider;

  const { txn, contractAddr } = await getWithdrawTxn({
    userAddress: currentAccount,
    amount,
    token,
    method,
    chainId,
  });

  return provider.sendTransactionAsync(currentAccount, contractAddr, {
    data: txn.encodeABI(),
    estimate: true,
    estimateFee: true,
    gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
  });
}

/**
 * Get fee for unstake with fixed proportion.
 *
 * @param provider - Ethereum provider
 * @param amount - amount of tokens to unstake
 * @returns  fee in ETH
 */
export async function getWithdrawFee({
  provider,
  amount,
  token,
  method,
  chainId,
}: IWithdrawArgs): Promise<BigNumber> {
  const { currentAccount } = provider;

  const { txn } = await getWithdrawTxn({
    userAddress: currentAccount,
    amount,
    token,
    method,
    chainId,
  });

  const estimatedGas: number = await txn.estimateGas({
    from: currentAccount,
  });

  return getContractMethodFee(estimatedGas);
}

interface IGetWithdrawTx {
  txn: IWeb3ContractTransaction;
  contractAddr: string;
}

interface IGetWithdrawTxArgs {
  userAddress: string;
  amount: BigNumber.Value;
  token: TInceptionToken;
  method: TWithdrawMethod;
  chainId: EEthereumNetworkId;
}

async function getWithdrawTxn({
  userAddress,
  amount,
  token,
  method,
  chainId,
}: IGetWithdrawTxArgs): Promise<IGetWithdrawTx> {
  const isHomechain = isTokenHomechain(chainId, token);

  if (isHomechain && token === OInceptionToken.inETH) {
    return getGenesisWithdrawTxn(userAddress, amount, method);
  }

  const readProvider = await getReadProvider(chainId);
  const vaultContract = getVaultContract(readProvider, token, !isHomechain);

  // uint256 iShares, address receiver
  const txn = vaultContract.methods[method](
    convertNumberToHex(amount),
    userAddress,
  );

  return {
    txn,
    contractAddr: vaultContract.options.address,
  };
}
