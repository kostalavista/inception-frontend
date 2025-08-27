import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ZERO } from 'modules/common/const';

import { getEigenAirdropContract } from './contract';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetEigenAirdropBalanceArgs {
  account: string;
  chainId: EEthereumNetworkId;
}

export async function getEigenAirdropBalance({
  account,
  chainId,
}: IGetEigenAirdropBalanceArgs): Promise<BigNumber> {
  const readProvider = await getReadProvider(chainId);
  const contract = getEigenAirdropContract(readProvider);

  const balance = await contract.methods.airdropBalances(account).call();

  const isClaimed = await contract.methods.claimed(account).call();

  if (isClaimed) {
    return ZERO;
  }

  return convertFromWei(balance);
}
