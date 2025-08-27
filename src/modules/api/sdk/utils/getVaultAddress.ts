import { EEthereumNetworkId } from '@ankr.com/provider';

import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from '../types';
import { getNetworkConfig } from './getNetworkConfig';

type Address = string;

/**
 * Get vault address by token name.
 *
 * @param {EEthereumNetworkId} chainId Chain ID.
 * @param {TTokenToRestake | TInceptionToken} token Token name.
 * @return {Address} vault address.
 */
export function getVaultAddress(
  chainId: EEthereumNetworkId,
  token: TTokenToRestake | TInceptionToken,
): Address {
  const { contracts } = getNetworkConfig(chainId);
  const {
    rVault,
    stVault,
    ankrETHVault,
    cbETHVault,
    wBETHVault,
    oETHVault,
    osETHVault,
    swEThVault,
    ETHxVault,
    sfrxEthVault,
    mETHVault,
    lsEthVault,
    eigenVault,
    slisBNBVault,
    tBTCVault,
    sFRAXVault,
    ethVault,
    wstETHVault,
  } = contracts;

  switch (token) {
    case OTokenToRestake.stETH:
    case OInceptionToken.instETH:
      return stVault;

    case OTokenToRestake.rETH:
    case OInceptionToken.inrETH:
      return rVault;

    case OTokenToRestake.ankrETH:
    case OInceptionToken.inankrETH:
      return ankrETHVault;

    case OTokenToRestake.cbETH:
    case OInceptionToken.incbETH:
      return cbETHVault;

    case OTokenToRestake.wBETH:
    case OInceptionToken.inwbETH:
      return wBETHVault;

    case OTokenToRestake.oETH:
    case OInceptionToken.inoETH:
      return oETHVault;

    case OTokenToRestake.osETH:
    case OInceptionToken.inosETH:
      return osETHVault;

    case OTokenToRestake.swETH:
    case OInceptionToken.inswETH:
      return swEThVault;

    case OTokenToRestake.ETHx:
    case OInceptionToken.inETHx:
      return ETHxVault;

    case OTokenToRestake.sfrxETH:
    case OInceptionToken.insfrxETH:
      return sfrxEthVault;

    case OTokenToRestake.mETH:
    case OInceptionToken.inmETH:
      return mETHVault;

    case OTokenToRestake.lsETH:
    case OInceptionToken.inlsETH:
      return lsEthVault;

    case OTokenToRestake.EIGEN:
    case OInceptionToken.inEIGEN:
      return eigenVault;

    case OTokenToRestake.slisBNB:
    case OInceptionToken.inslisBNB:
      return slisBNBVault;

    case OTokenToRestake.tBTC:
    case OInceptionToken.intBTC:
      return tBTCVault;

    case OTokenToRestake.sFRAX:
    case OInceptionToken.insFRAX:
      return sFRAXVault;

    case OTokenToRestake.ETH:
    case OInceptionToken.inETH:
      return ethVault;

    case OTokenToRestake.wstETH:
    case OInceptionToken.inwstETHs:
      return wstETHVault;

    default:
      throw new Error('Invalid token');
  }
}
