import { EEthereumNetworkId, ITokenInfo } from '@ankr.com/provider';

import { ERC20_TOKEN_DECIMALS } from 'modules/common/const';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { getTokenContract, getXERC20Contract } from './contract';
import { TInceptionToken, TWriteProvider } from './types';
import { getReadProvider } from './utils/getReadProvider';

export async function addTokenToWallet(
  provider: TWriteProvider,
  token: TInceptionToken,
  chainId: EEthereumNetworkId,
): Promise<boolean> {
  const readProvider = await getReadProvider(chainId);
  const contract = isTokenHomechain(chainId, token)
    ? getTokenContract(readProvider, token)
    : getXERC20Contract(readProvider, token);
  const symbol: string = await contract.methods.symbol().call();

  const data: ITokenInfo = {
    address: contract.options.address,
    symbol,
    decimals: ERC20_TOKEN_DECIMALS,
    chainId,
  };

  return provider.addTokenToWallet(data);
}
