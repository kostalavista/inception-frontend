import BigNumber from 'bignumber.js';

import { getIncreasedGasLimit } from './utils/getIncreasedGasLimit';
import { getReadProvider } from './utils/getReadProvider';

export async function getContractMethodFee(
  estimatedGas: number,
): Promise<BigNumber> {
  const provider = await getReadProvider();

  const increasedGasLimit = getIncreasedGasLimit(estimatedGas);

  return provider.getContractMethodFee(increasedGasLimit);
}
