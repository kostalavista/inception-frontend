import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { IWeb3ContractTransaction } from '../../common/types';
import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getBridgeContract } from './contract';
import { TInceptionToken, TWriteProvider } from './types';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getIncreasedGasLimit } from './utils/getIncreasedGasLimit';
import { getReadProvider } from './utils/getReadProvider';
import { getTokenAddress } from './utils/getTokenAddress';
import { getXERC20Address } from './utils/getXERC20Address';

interface BridgeDepositArgs {
  provider: TWriteProvider;
  amount: BigNumber;
  token: TInceptionToken;
  receiver: string;
  destinationChain: EEthereumNetworkId;
  isXERC20: boolean;
}

/**
 * Bridge deposit
 */
export async function bridgeDeposit({
  provider,
  amount,
  token,
  receiver,
  destinationChain,
  isXERC20,
}: BridgeDepositArgs): Promise<IWeb3SendResult> {
  const bridgeContract = getBridgeContract(provider);
  const tokenAddress = getTokenAddress(provider.currentChain, token);
  const xERC20Address = getXERC20Address(provider.currentChain, token);

  const amountWei = convertNumberToHex(amount);

  const data = bridgeContract.methods
    .deposit(
      isXERC20 ? xERC20Address : tokenAddress,
      destinationChain,
      receiver,
      amountWei,
    )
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

/**
 * Get fee for Bridge Deposit with fixed proportion.
 */
export async function getBridgeDepositFee({
  provider,
  amount,
  token,
  destinationChain,
  isXERC20,
}: BridgeDepositArgs): Promise<BigNumber> {
  const { currentAccount } = provider;

  const [readProvider, { txn }] = await Promise.all([
    getReadProvider(),
    getBridgeDepositTxn({
      userAddress: currentAccount,
      amount,
      token,
      isXERC20,
      destinationChain,
    }),
  ]);

  const estimatedGas: number = await txn.estimateGas({
    from: currentAccount,
  });

  const increasedGasLimit = getIncreasedGasLimit(estimatedGas);

  return readProvider.getContractMethodFee(increasedGasLimit);
}

interface IGetWithdrawTx {
  txn: IWeb3ContractTransaction;
  contractAddr: string;
}

interface IGetWithdrawTxArgs {
  userAddress: string;
  amount: BigNumber.Value;
  token: TInceptionToken;
  isXERC20: boolean;
  destinationChain: EEthereumNetworkId;
}

async function getBridgeDepositTxn({
  userAddress,
  amount,
  token,
  isXERC20,
  destinationChain,
}: IGetWithdrawTxArgs): Promise<IGetWithdrawTx> {
  const readProvider = await getReadProvider();
  const bridgeContract = getBridgeContract(readProvider);
  const tokenAddress = getTokenAddress(readProvider.currentChain, token);
  const xERC20Address = getXERC20Address(readProvider.currentChain, token);

  const amountWei = convertNumberToHex(amount);

  const txn = bridgeContract.methods.deposit(
    isXERC20 ? xERC20Address : tokenAddress,
    destinationChain,
    userAddress,
    amountWei,
  );

  return {
    txn,
    contractAddr: bridgeContract.options.address,
  };
}
