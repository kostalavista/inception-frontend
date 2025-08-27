import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';

import { getVaultContract } from './contract';
import { getGenesisMinStakeAmount } from './genesis/getGenesisMinStakeAmount';
import { OInceptionToken, TInceptionToken, TTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';
import { getInceptionToken } from './utils/getTokenPair';

/**
 * Returns min vault amount.
 *
 * @param token - Inception token or Token to restake.
 */
export async function getMinVaultAmount(
  token: TInceptionToken | TTokenToRestake,
  chainId: EEthereumNetworkId,
): Promise<BigNumber> {
  const inceptionToken = isInceptionTokenValid(token)
    ? token
    : getInceptionToken(token);
  const isHomechain = isTokenHomechain(chainId, inceptionToken);

  if (isHomechain && inceptionToken === OInceptionToken.inETH) {
    return getGenesisMinStakeAmount();
  }

  const provider = await getReadProvider(chainId);
  const vaultContract = getVaultContract(provider, token, !isHomechain);
  const data: string = await vaultContract.methods.minAmount().call();

  return convertFromWei(data);
}
