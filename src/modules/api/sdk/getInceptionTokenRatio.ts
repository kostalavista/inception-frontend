import BigNumber from 'bignumber.js';

import { getVaultContract } from './contract';
import { TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

/**
 * Returns ratio of inception token to native token.
 *
 * @param token - Inception token.
 */
export async function getInceptionTokenRatio(
  token: TInceptionToken,
): Promise<BigNumber> {
  const provider = await getReadProvider();
  const vaultContract = getVaultContract(provider, token);
  const data: string = await vaultContract.methods.ratio().call();

  return convertFromWei(data);
}
