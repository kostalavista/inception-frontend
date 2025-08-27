import { EEthereumNetworkId } from '@ankr.com/provider';

import { ETH_SCALE, ZERO_ADDRESS } from 'modules/common/const';

import { IERC20 } from '../abi';
import { getReadProvider } from './utils/getReadProvider';

interface IGetErc20SymbolArgs {
  tokenAddress: string;
  chainId: EEthereumNetworkId;
}

export async function getErc20Scale({
  tokenAddress,
  chainId,
}: IGetErc20SymbolArgs): Promise<number> {
  if (tokenAddress === ZERO_ADDRESS) return ETH_SCALE;

  const readProvider = await getReadProvider(chainId);
  const tokenContract = readProvider.createContract(IERC20, tokenAddress);

  const decimals = await tokenContract.methods.decimals().call();

  return 10 ** decimals;
}
