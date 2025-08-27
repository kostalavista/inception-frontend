import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { IERC20 } from '../abi';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

interface IGetAllowanceArgs {
  account: string;
  tokenAddress: string;
  spender: string;
  chainId: EEthereumNetworkId;
}

export async function getAllowance({
  account,
  tokenAddress,
  spender,
  chainId,
}: IGetAllowanceArgs): Promise<BigNumber> {
  const provider = await getReadProvider(chainId);

  const tokenContract = provider.createContract(IERC20, tokenAddress);
  const data = await tokenContract.methods.allowance(account, spender).call();

  return convertFromWei(data);
}
