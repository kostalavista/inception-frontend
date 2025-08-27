import { EEthereumNetworkId } from '@ankr.com/provider';

import { OTokenToRestake, TInceptionToken, TTokenToRestake } from '../types';
import { getNetworkConfig } from './getNetworkConfig';
import { getNativeToken } from './getTokenPair';

type BlockNumber = number;

/**
 * @param {EEthereumNetworkId} chainId - chain ID
 * @param {TTokenToRestake | TInceptionToken} token - token name
 *
 * @return {BlockNumber} start block number for history. It equals to the block number when the vault was deployed.
 */
export function getVaultStartBlock(
  chainId: EEthereumNetworkId,
  token: TTokenToRestake | TInceptionToken,
): BlockNumber {
  const nativeToken = isNativeToken(token) ? token : getNativeToken(token);
  const { startBlocks } = getNetworkConfig(chainId);

  return startBlocks[nativeToken];
}

function isNativeToken(
  token: TInceptionToken | TTokenToRestake,
): token is TTokenToRestake {
  return token in OTokenToRestake;
}
