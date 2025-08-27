import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { getEthBalance } from './getEthBalance';
import { OTokenToRestake, TInceptionToken, TTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetTokenBalanceArgs {
  account: string;
  token: TTokenToRestake | TInceptionToken;
  chainId: EEthereumNetworkId;
}

export async function getTokenBalance({
  account,
  token,
  chainId,
}: IGetTokenBalanceArgs): Promise<BigNumber> {
  if (token === OTokenToRestake.ETH) {
    return getEthBalance(account, chainId);
  }

  const readProvider = await getReadProvider(chainId);
  const tokenContract = getTokenContract(readProvider, token);

  const balance = await tokenContract.methods.balanceOf(account).call();

  return convertFromWei(balance);
}
