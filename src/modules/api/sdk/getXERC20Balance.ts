import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getXERC20Contract } from './contract';
import { TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetTokenBalanceArgs {
  account: string;
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

export async function getXERC20Balance({
  account,
  token,
  chainId,
}: IGetTokenBalanceArgs): Promise<BigNumber> {
  const readProvider = await getReadProvider(chainId);
  const tokenContract = getXERC20Contract(readProvider, token);

  const balance = await tokenContract.methods.balanceOf(account).call();

  return convertFromWei(balance);
}
