import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetTokenBalanceArgs {
  account: string;
  chainId: EEthereumNetworkId;
}

export async function getEigenBalance({
  account,
  chainId,
}: IGetTokenBalanceArgs): Promise<BigNumber> {
  const readProvider = await getReadProvider(chainId);
  const contract = getTokenContract(readProvider, OTokenToRestake.EIGEN);

  const balance = await contract.methods.balanceOf(account).call();

  return convertFromWei(balance);
}
