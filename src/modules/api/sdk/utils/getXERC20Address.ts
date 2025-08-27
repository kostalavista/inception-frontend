import { EEthereumNetworkId } from '@ankr.com/provider';

import { OInceptionToken, TInceptionToken } from '../types';
import { getNetworkConfig } from './getNetworkConfig';

type Address = string;

/**
 * Get xERC20 address by token name.
 *
 * @param {EEthereumNetworkId} chainId Chain ID.
 * @param {TInceptionToken} token Token name.
 * @return {Address} xERC20 address.
 */
export function getXERC20Address(
  chainId: EEthereumNetworkId,
  token: TInceptionToken,
): Address {
  const { contracts } = getNetworkConfig(chainId);
  const {
    instEthXERC20,
    inrEthXERC20,
    inankrETHXERC20,
    incbEthXERC20,
    inwbETHXERC20,
    inoETHXERC20,
    inosETHXERC20,
    inswETHXERC20,
    inETHxXERC20,
    insfrxEthXERC20,
    inmETHXERC20,
    inlsEthXERC20,
    inEthXERC20,
    insFRAXXERC20,
    inslisBNBXERC20,
    inwstETHsXERC20,
  } = contracts;

  switch (token) {
    case OInceptionToken.instETH:
      return instEthXERC20;

    case OInceptionToken.inrETH:
      return inrEthXERC20;

    case OInceptionToken.inankrETH:
      return inankrETHXERC20;

    case OInceptionToken.incbETH:
      return incbEthXERC20;

    case OInceptionToken.inwbETH:
      return inwbETHXERC20;

    case OInceptionToken.inoETH:
      return inoETHXERC20;

    case OInceptionToken.inosETH:
      return inosETHXERC20;

    case OInceptionToken.inswETH:
      return inswETHXERC20;

    case OInceptionToken.inETHx:
      return inETHxXERC20;

    case OInceptionToken.insfrxETH:
      return insfrxEthXERC20;

    case OInceptionToken.inmETH:
      return inmETHXERC20;

    case OInceptionToken.inlsETH:
      return inlsEthXERC20;

    case OInceptionToken.inETH:
      return inEthXERC20;

    case OInceptionToken.insFRAX:
      return insFRAXXERC20;

    case OInceptionToken.inslisBNB:
      return inslisBNBXERC20;

    case OInceptionToken.inwstETHs:
      return inwstETHsXERC20;

    default:
      throw new Error('Invalid token');
  }
}
