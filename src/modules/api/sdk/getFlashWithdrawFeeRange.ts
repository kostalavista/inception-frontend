import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { getVaultContract } from './contract';
import { getGenesisFlashWithdrawFeeRange } from './genesis/getGenesisFlashWithdrawFeeRange';
import { OInceptionToken, TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetFlashWithdrawFeeRange {
  min: BigNumber;
  max: BigNumber;
}

export async function getFlashWithdrawFeeRange(
  token: TInceptionToken,
  chainId: EEthereumNetworkId,
): Promise<IGetFlashWithdrawFeeRange> {
  const isHomechain = isTokenHomechain(chainId, token);

  if (isHomechain && token === OInceptionToken.inETH) {
    return getGenesisFlashWithdrawFeeRange();
  }

  const provider = await getReadProvider(chainId);

  const vaultContract = getVaultContract(provider, token, !isHomechain);

  const maxPercentWei = await vaultContract.methods.MAX_PERCENT().call();
  const maxFlashFeeRateWei = await vaultContract.methods
    .maxFlashFeeRate()
    .call();
  const optimalWithdrawalRateWei = await vaultContract.methods
    .optimalWithdrawalRate()
    .call();

  const maxPercent = convertFromWei(maxPercentWei);
  const maxFlashFeeRate = convertFromWei(maxFlashFeeRateWei);
  const optimalWithdrawalRate = convertFromWei(optimalWithdrawalRateWei);

  return {
    min: optimalWithdrawalRate.div(maxPercent),
    max: maxFlashFeeRate.div(maxPercent),
  };
}
