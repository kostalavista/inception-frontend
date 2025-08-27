import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { getVaultContract } from './contract';
import { getGenesisFlashCapacity } from './genesis/getGenesisFlashCapacity';
import { OInceptionToken, TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getFlashCapacity(
  token: TInceptionToken,
  chainId: EEthereumNetworkId,
): Promise<BigNumber> {
  const isHomechain = isTokenHomechain(chainId, token);

  if (isHomechain && token === OInceptionToken.inETH) {
    return getGenesisFlashCapacity();
  }

  const provider = await getReadProvider(chainId);

  const vaultContract = getVaultContract(provider, token, !isHomechain);

  const flashCapacity = await vaultContract.methods.getFlashCapacity().call();

  return convertFromWei(flashCapacity);
}
