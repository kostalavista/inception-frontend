import { EEthereumNetworkId } from '@ankr.com/provider';

import { ZERO_ADDRESS } from 'modules/common/const';

import { IERC20 } from '../abi';
import { OTokenToRestake } from './types';
import { getReadProvider } from './utils/getReadProvider';

interface IGetErc20SymbolArgs {
  tokenAddress: string;
  chainId: EEthereumNetworkId;
}

export async function getErc20Symbol({
  tokenAddress,
  chainId,
}: IGetErc20SymbolArgs): Promise<string> {
  if (tokenAddress === ZERO_ADDRESS) return OTokenToRestake.ETH;

  const readProvider = await getReadProvider(chainId);
  const tokenContract = readProvider.createContract(IERC20, tokenAddress);

  const symbol = await tokenContract.methods.symbol().call();

  return symbol;
}
