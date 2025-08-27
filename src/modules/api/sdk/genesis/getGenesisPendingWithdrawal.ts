import BigNumber from 'bignumber.js';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

export async function getGenesisPendingWithdrawal(
  userAddress: string,
): Promise<BigNumber> {
  const readProvider = await getReadProvider();
  const contract = getGenesisPoolContract(readProvider);

  const unstakes = await contract.methods
    .getTotalUnstakesOf(userAddress)
    .call();

  const claimable = await contract.methods.claimableOf(userAddress).call();

  return convertFromWei(unstakes).plus(convertFromWei(claimable));
}
