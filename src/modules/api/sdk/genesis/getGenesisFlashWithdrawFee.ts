import BigNumber from 'bignumber.js';

import { convertFromWei } from '../utils/convertFromWei';
import { convertToWei } from '../utils/convertToWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

export async function getGenesisFlashWithdrawFee(
  amount: BigNumber.Value,
): Promise<BigNumber> {
  const provider = await getReadProvider();

  const poolContract = getGenesisPoolContract(provider);

  const amountWei = convertToWei(amount);

  const data = await poolContract.methods
    .calculateFlashUnstakeFee(amountWei)
    .call();

  return convertFromWei(data);
}
