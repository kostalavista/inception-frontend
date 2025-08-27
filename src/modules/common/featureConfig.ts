import {
  OExtraTokenToRestake,
  OInceptionToken,
  OTokenToRestake,
  TExtraTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api/sdk/types';

import { IS_DEV, IS_LOCAL, IS_PROD } from './const';

export const featureConfig = {
  isDeFiFeaturedEnabled: IS_DEV || IS_LOCAL,
  isDeFiStatEnabled: IS_DEV || IS_LOCAL,
};

/**
 * Tokens that are available for restaking.
 * Some tokens are available only in production.
 */
export const availableTokens: Record<
  TTokenToRestake | TExtraTokenToRestake,
  boolean
> = {
  [OTokenToRestake.rETH]: true,
  [OTokenToRestake.stETH]: true,
  [OTokenToRestake.ETH]: true,
  [OTokenToRestake.ankrETH]: IS_PROD,
  [OTokenToRestake.cbETH]: IS_PROD,
  [OTokenToRestake.wBETH]: IS_PROD,
  [OTokenToRestake.oETH]: IS_PROD,
  [OTokenToRestake.osETH]: IS_PROD,
  [OTokenToRestake.swETH]: IS_PROD,
  [OTokenToRestake.ETHx]: IS_PROD,
  [OTokenToRestake.sfrxETH]: IS_PROD,
  [OTokenToRestake.mETH]: IS_PROD,
  [OTokenToRestake.lsETH]: IS_PROD,
  [OTokenToRestake.EIGEN]: IS_PROD,
  [OTokenToRestake.tBTC]: IS_PROD,
  [OTokenToRestake.slisBNB]: IS_PROD,
  [OTokenToRestake.sFRAX]: IS_PROD,
  [OTokenToRestake.wstETH]: IS_PROD,
  [OExtraTokenToRestake.DAI]: IS_PROD,
  [OExtraTokenToRestake.USDC]: IS_PROD,
  [OExtraTokenToRestake.USDT]: IS_PROD,
  [OExtraTokenToRestake.wETH]: IS_PROD,
  [OExtraTokenToRestake.woETH]: IS_PROD,
};

export const availableBridgeTokens: Record<TInceptionToken, boolean> = {
  [OInceptionToken.inrETH]: false,
  [OInceptionToken.instETH]: true,
  [OInceptionToken.inankrETH]: IS_PROD,
  [OInceptionToken.incbETH]: IS_PROD,
  [OInceptionToken.inwbETH]: IS_PROD,
  [OInceptionToken.inoETH]: false,
  [OInceptionToken.inosETH]: false,
  [OInceptionToken.inswETH]: false,
  [OInceptionToken.inETHx]: false,
  [OInceptionToken.insfrxETH]: IS_PROD,
  [OInceptionToken.inmETH]: false,
  [OInceptionToken.inlsETH]: false,
  [OInceptionToken.inETH]: true,
  [OInceptionToken.inEIGEN]: false,
  [OInceptionToken.intBTC]: false,
  [OInceptionToken.inslisBNB]: IS_PROD,
  [OInceptionToken.insFRAX]: IS_PROD,
  [OInceptionToken.inwstETHs]: IS_PROD,
};
