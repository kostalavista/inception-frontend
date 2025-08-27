import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { IERC20 } from '../abi';
import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getErc20Scale } from './getErc20Scale';
import { TWriteProvider } from './types';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getReadProvider } from './utils/getReadProvider';

interface IApproveArgs {
  provider: TWriteProvider;
  amount: BigNumber;
  tokenAddress: string;
  spender: string;
  chainId: EEthereumNetworkId;
}

/**
 * Approve amount before deposit
 */
export async function approve({
  provider,
  amount,
  tokenAddress,
  spender,
  chainId,
}: IApproveArgs): Promise<IWeb3SendResult> {
  const readProvider = await getReadProvider();
  const tokenContract = readProvider.createContract(IERC20, tokenAddress);

  const scale = await getErc20Scale({ tokenAddress, chainId });

  const data = tokenContract.methods
    .approve(spender, convertNumberToHex(amount, scale))
    .encodeABI();

  return provider.sendTransactionAsync(
    provider.currentAccount,
    tokenContract.options.address,
    {
      data,
      estimate: true,
      estimateFee: true,
      gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
    },
  );
}
