import { IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getTokenContract } from './contract';
import { TInceptionToken, TWriteProvider } from './types';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getNetworkConfig } from './utils/getNetworkConfig';

/**
 * Approve amount before deposit
 */
export async function bridgeApprove(
  provider: TWriteProvider,
  amount: BigNumber,
  token: TInceptionToken,
): Promise<IWeb3SendResult> {
  const {
    contracts: { bridge },
  } = getNetworkConfig(provider.currentChain);
  const tokenContract = getTokenContract(provider, token);

  const data = tokenContract.methods
    .approve(bridge, convertNumberToHex(amount))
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
