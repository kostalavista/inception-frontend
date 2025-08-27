import BigNumber from 'bignumber.js';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

export async function getGenesisMinStakeAmount(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const contract = getGenesisPoolContract(provider);

  const minAmount = await contract.methods.getMinStake().call();

  return convertFromWei(minAmount);
}
