import { EEthereumNetworkId } from '@ankr.com/provider';

import { ZERO_ADDRESS } from 'modules/common/const';

import {
  OExtraTokenToRestake,
  OInceptionToken,
  OTokenToRestake,
  TExtraTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from '../types';
import { getNetworkConfig } from './getNetworkConfig';

type TAddress = string;
type TToken = TTokenToRestake | TInceptionToken | TExtraTokenToRestake;

/**
 * Get token address by token name.
 *
 * @param {EEthereumNetworkId} chainId Chain ID.
 * @param {TToken} token Token name.
 * @return {TAddress} Token address.
 */
export function getTokenAddress(
  chainId: EEthereumNetworkId,
  token: TToken,
): TAddress {
  const { contracts } = getNetworkConfig(chainId);
  const {
    stEthToken,
    rEthToken,
    inrEthToken,
    instEthToken,
    ankrETHToken,
    inankrETHToken,
    cbEthToken,
    incbEthToken,
    wBETHToken,
    inwbETHToken,
    oETHToken,
    inoETHToken,
    osETHToken,
    inosETHToken,
    swETHToken,
    inswETHToken,
    ETHxToken,
    inETHxToken,
    sfrxEthToken,
    insfrxEthToken,
    mETHToken,
    inmETHToken,
    lsEthToken,
    inlsEthToken,
    inETHToken,
    eigenToken,
    inEigenToken,
    tBTCToken,
    intBTCToken,
    slisBNBToken,
    inslisBNBToken,
    sFRAXToken,
    insFRAXToken,
    daiToken,
    usdcToken,
    usdtToken,
    wETHToken,
    wstETHToken,
    woETHToken,
    inwstETHsToken,
  } = contracts;

  switch (token) {
    case OTokenToRestake.stETH:
      return stEthToken;
    case OInceptionToken.instETH:
      return instEthToken;

    case OTokenToRestake.rETH:
      return rEthToken;
    case OInceptionToken.inrETH:
      return inrEthToken;

    case OTokenToRestake.ankrETH:
      return ankrETHToken;
    case OInceptionToken.inankrETH:
      return inankrETHToken;

    case OTokenToRestake.cbETH:
      return cbEthToken;
    case OInceptionToken.incbETH:
      return incbEthToken;

    case OTokenToRestake.wBETH:
      return wBETHToken;
    case OInceptionToken.inwbETH:
      return inwbETHToken;

    case OTokenToRestake.oETH:
      return oETHToken;
    case OInceptionToken.inoETH:
      return inoETHToken;

    case OTokenToRestake.osETH:
      return osETHToken;
    case OInceptionToken.inosETH:
      return inosETHToken;

    case OTokenToRestake.swETH:
      return swETHToken;
    case OInceptionToken.inswETH:
      return inswETHToken;

    case OTokenToRestake.ETHx:
      return ETHxToken;
    case OInceptionToken.inETHx:
      return inETHxToken;

    case OTokenToRestake.sfrxETH:
      return sfrxEthToken;
    case OInceptionToken.insfrxETH:
      return insfrxEthToken;

    case OTokenToRestake.mETH:
      return mETHToken;
    case OInceptionToken.inmETH:
      return inmETHToken;

    case OTokenToRestake.lsETH:
      return lsEthToken;
    case OInceptionToken.inlsETH:
      return inlsEthToken;

    case OInceptionToken.inETH:
      return inETHToken;

    case OTokenToRestake.ETH:
      return ZERO_ADDRESS;

    case OTokenToRestake.EIGEN:
      return eigenToken;

    case OInceptionToken.inEIGEN:
      return inEigenToken;

    case OTokenToRestake.tBTC:
      return tBTCToken;

    case OInceptionToken.intBTC:
      return intBTCToken;

    case OTokenToRestake.slisBNB:
      return slisBNBToken;

    case OInceptionToken.inslisBNB:
      return inslisBNBToken;

    case OTokenToRestake.sFRAX:
      return sFRAXToken;

    case OInceptionToken.insFRAX:
      return insFRAXToken;

    case OTokenToRestake.wstETH:
      return wstETHToken;

    case OInceptionToken.inwstETHs:
      return inwstETHsToken;

    case OExtraTokenToRestake.DAI:
      return daiToken;

    case OExtraTokenToRestake.USDC:
      return usdcToken;

    case OExtraTokenToRestake.USDT:
      return usdtToken;

    case OExtraTokenToRestake.wETH:
      return wETHToken;

    case OExtraTokenToRestake.woETH:
      return woETHToken;

    default:
      throw new Error('Invalid token');
  }
}
