import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { getVaultContract } from './contract';
import { getGenesisFlashWithdrawFee } from './genesis/getGenesisFlashWithdrawFee';
import { OInceptionToken, TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { convertToWei } from './utils/convertToWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getFlashWithdrawFee(
  token: TInceptionToken,
  amount: BigNumber.Value,
  chainId: EEthereumNetworkId,
): Promise<BigNumber> {
  const isHomechain = isTokenHomechain(chainId, token);

  if (isHomechain && token === OInceptionToken.inETH) {
    return getGenesisFlashWithdrawFee(amount);
  }

  const provider = await getReadProvider(chainId);

  const vaultContract = getVaultContract(provider, token, !isHomechain);

  const amountWei = convertToWei(amount);

  const data = await vaultContract.methods
    .calculateFlashWithdrawFee(amountWei)
    .call();

  return convertFromWei(data);
}
