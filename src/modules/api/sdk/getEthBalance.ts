import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export async function getEthBalance(
  account: string,
  chainId: EEthereumNetworkId,
): Promise<BigNumber> {
  const readProvider = await getReadProvider(chainId);
  const web3 = readProvider.getWeb3();
  const balance = await web3.eth.getBalance(account);

  return convertFromWei(balance);
}
