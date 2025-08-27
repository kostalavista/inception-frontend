import { IWeb3SendResult } from '@ankr.com/provider';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';

import { ETH_GAS_LIMIT_MULTIPLIER } from './const';
import { getVaultContract } from './contract';
import { genesisClaim } from './genesis/genesisClaim';
import {
  OInceptionToken,
  TInceptionToken,
  TTokenToRestake,
  TWriteProvider,
} from './types';
import { getInceptionToken } from './utils/getTokenPair';

export async function claim(
  provider: TWriteProvider,
  token: TTokenToRestake | TInceptionToken,
): Promise<IWeb3SendResult> {
  const inceptionToken = isInceptionTokenValid(token)
    ? token
    : getInceptionToken(token);
  const isHomechain = isTokenHomechain(provider.currentChain, inceptionToken);

  if (isHomechain && inceptionToken === OInceptionToken.inETH) {
    return genesisClaim(provider);
  }

  const vaultContract = getVaultContract(provider, token);

  const txn = vaultContract.methods.redeem(provider.currentAccount);

  return provider.sendTransactionAsync(
    provider.currentAccount,
    vaultContract.options.address,
    {
      data: txn.encodeABI(),
      estimate: true,
      estimateFee: true,
      gasLimitMultiplier: ETH_GAS_LIMIT_MULTIPLIER,
    },
  );
}
