import { EEthereumNetworkId } from '@ankr.com/provider';

import {
  getBridgeAddress,
  getInceptionToken,
  getVaultAddress,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';

import { ETH_NETWORK_BY_ENV, ZERO_ADDRESS } from '../const';
import { getTokenNetworksConfig } from '../tokenNetworksConfig';
import { isNativeTokenValid } from './isTokenValid';

export function getTokenNetworks(
  token: TTokenToRestake | TInceptionToken,
): EEthereumNetworkId[] {
  const config = getTokenNetworksConfig();

  if (isNativeTokenValid(token)) {
    return config[getInceptionToken(token)];
  }

  return config[token];
}

export function getRestakingTokenNetworks(
  token: TTokenToRestake | TInceptionToken,
): EEthereumNetworkId[] {
  const networks = getTokenNetworks(token);

  return networks.filter(
    network =>
      network === ETH_NETWORK_BY_ENV ||
      getVaultAddress(network, token) !== ZERO_ADDRESS,
  );
}

export function getBridgeTokenNetworks(
  token: TTokenToRestake | TInceptionToken,
): EEthereumNetworkId[] {
  const networks = getTokenNetworks(token);
  return networks.filter(
    network =>
      network === ETH_NETWORK_BY_ENV ||
      getBridgeAddress(network) !== ZERO_ADDRESS,
  );
}
