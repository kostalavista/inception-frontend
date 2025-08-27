import BigNumber from 'bignumber.js';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

export async function getGenesisFlashCapacity(): Promise<BigNumber> {
  const provider = await getReadProvider();

  const poolContract = getGenesisPoolContract(provider);

  const flashCapacity = await poolContract.methods.getFlashCapacity().call();

  return convertFromWei(flashCapacity);
}
