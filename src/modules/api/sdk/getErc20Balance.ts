import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ZERO_ADDRESS } from 'modules/common/const';

import { IERC20 } from '../abi';
import { getErc20Scale } from './getErc20Scale';
import { getEthBalance } from './getEthBalance';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetErc20BalanceArgs {
  account: string;
  tokenAddress: string;
  chainId: EEthereumNetworkId;
}
export async function getErc20Balance({
  account,
  tokenAddress,
  chainId,
}: IGetErc20BalanceArgs): Promise<BigNumber> {
  if (tokenAddress === ZERO_ADDRESS) {
    return getEthBalance(account, chainId);
  }

  const readProvider = await getReadProvider(chainId);
  const tokenContract = readProvider.createContract(IERC20, tokenAddress);

  const balance = await tokenContract.methods.balanceOf(account).call();
  const scale = await getErc20Scale({ tokenAddress, chainId });

  return convertFromWei(balance, scale);
}
