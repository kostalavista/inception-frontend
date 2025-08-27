import BigNumber from 'bignumber.js';

import { getVaultContract } from './contract';
import { getGenesisTVLFromContract } from './genesis/getGenesisTVL';
import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

/**
 * Returns the total value locked in the vault in ETH.
 *
 * @param {TInceptionToken, TTokenToRestake} token - Inception or Restake token.
 */
export const getTVL = async (
  token: TInceptionToken | TTokenToRestake,
): Promise<BigNumber> => {
  if (token === OTokenToRestake.ETH || token === OInceptionToken.inETH) {
    return getGenesisTVLFromContract();
  }

  const provider = await getReadProvider();
  const vaultContract = getVaultContract(provider, token);
  const totalDeposited = await vaultContract.methods.getTotalDeposited().call();
  const amountToWithdraw = await vaultContract.methods
    .totalAmountToWithdraw()
    .call();

  const tvl = convertFromWei(totalDeposited).minus(
    convertFromWei(amountToWithdraw),
  );

  return tvl;
};
