import BigNumber from 'bignumber.js';

import { getTokenContract } from 'modules/api/sdk/contract';
import {
  OInceptionToken,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api/sdk/types';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

export async function getGenesisDepositBonus(
  token: TInceptionToken | TTokenToRestake,
  amount: BigNumber,
): Promise<BigNumber> {
  const isInETHToken = isInceptionTokenValid(token);

  const provider = await getReadProvider();

  const poolContract = getGenesisPoolContract(provider);

  // eslint-disable-next-line @typescript-eslint/require-await
  const amountWei = await (async () => {
    const weiValue = amount.multipliedBy(new BigNumber('1000000000000000000'));
    const weiValueStr = weiValue.toFixed();

    if (isInETHToken) {
      const tokenContract = getTokenContract(provider, OInceptionToken.inETH);
      return tokenContract.methods.convertToAmount(weiValueStr).call();
    }

    return weiValueStr;
  })();

  const [depositBonusWei, bonusAmountWei] = await Promise.all([
    poolContract.methods.calculateStakeBonus(amountWei).call(),
    poolContract.methods.stakeBonusAmount().call(),
  ]);

  const depositBonus = convertFromWei(depositBonusWei);
  const bonusAmount = convertFromWei(bonusAmountWei);

  return depositBonus.isGreaterThan(bonusAmount) ? bonusAmount : depositBonus;
}
