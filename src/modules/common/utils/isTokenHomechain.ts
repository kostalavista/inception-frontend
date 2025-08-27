import { EEthereumNetworkId } from '@ankr.com/provider';

import { getTokenAddress, TInceptionToken } from 'modules/api';
import { ZERO_ADDRESS } from 'modules/common/const';

export function isTokenHomechain(
  chainId: EEthereumNetworkId,
  token: TInceptionToken,
): boolean {
  const address = getTokenAddress(chainId, token);

  return !!address && address !== ZERO_ADDRESS;
}
