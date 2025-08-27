import BigNumber from 'bignumber.js';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

interface IGetGenesisFlashWithdrawFeeRange {
  min: BigNumber;
  max: BigNumber;
}

export async function getGenesisFlashWithdrawFeeRange(): Promise<IGetGenesisFlashWithdrawFeeRange> {
  const provider = await getReadProvider();
  const poolContract = getGenesisPoolContract(provider);

  const maxPercentWei = await poolContract.methods.MAX_PERCENT().call();
  const maxFlashFeeRateWei = await poolContract.methods
    .maxFlashFeeRate()
    .call();
  const optimalWithdrawalRateWei = await poolContract.methods
    .optimalUnstakeRate()
    .call();

  const maxPercent = convertFromWei(maxPercentWei);
  const maxFlashFeeRate = convertFromWei(maxFlashFeeRateWei);
  const optimalWithdrawalRate = convertFromWei(optimalWithdrawalRateWei);

  return {
    min: optimalWithdrawalRate.div(maxPercent),
    max: maxFlashFeeRate.div(maxPercent),
  };
}
