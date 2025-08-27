import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ZERO } from 'modules/common/const';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';

import { getVaultContract } from './contract';
import { getGenesisDepositBonus } from './genesis/getGenesisDepositBonus';
import { OInceptionToken, TInceptionToken, TTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';
import { getInceptionToken } from './utils/getTokenPair';

export async function getDepositBonus(
  token: TInceptionToken | TTokenToRestake,
  amount: BigNumber,
  chainId: EEthereumNetworkId,
): Promise<BigNumber> {
  if (amount.isZero()) {
    return ZERO;
  }

  const inceptionToken = isInceptionTokenValid(token)
    ? token
    : getInceptionToken(token);
  const isHomechain = isTokenHomechain(chainId, inceptionToken);

  if (isHomechain && inceptionToken === OInceptionToken.inETH) {
    return getGenesisDepositBonus(token, amount);
  }

  const isInceptionToken = isInceptionTokenValid(token);

  const provider = await getReadProvider(chainId);

  const vaultContract = getVaultContract(provider, token, !isHomechain);

  // eslint-disable-next-line @typescript-eslint/require-await
  const amountWei = await (async () => {
    const weiValue = amount.multipliedBy(new BigNumber('1000000000000000000'));
    const weiValueStr = weiValue.toFixed();

    if (isInceptionToken) {
      return vaultContract.methods.convertToAssets(weiValueStr).call();
    }

    return weiValueStr;
  })();

  const [depositBonusWei, bonusAmountWei] = await Promise.all([
    vaultContract.methods.calculateDepositBonus(amountWei).call(),
    vaultContract.methods.depositBonusAmount().call(),
  ]);

  const depositBonus = convertFromWei(depositBonusWei);
  const bonusAmount = convertFromWei(bonusAmountWei);

  return depositBonus.isGreaterThan(bonusAmount) ? bonusAmount : depositBonus;
}
