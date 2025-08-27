import {
  OBaseToken,
  OInceptionToken,
  OTokenToRestake,
  TBaseToken,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';

/**
 * @param {TTokenToRestake} token - token to restake. E.g. `stETH`
 *
 * @return {TInceptionToken} returns the inception token. E.g. `instETH`
 */
export function getInceptionToken(token: TTokenToRestake): TInceptionToken {
  switch (token) {
    case OTokenToRestake.rETH:
      return OInceptionToken.inrETH;

    case OTokenToRestake.ankrETH:
      return OInceptionToken.inankrETH;

    case OTokenToRestake.cbETH:
      return OInceptionToken.incbETH;

    case OTokenToRestake.wBETH:
      return OInceptionToken.inwbETH;

    case OTokenToRestake.oETH:
      return OInceptionToken.inoETH;

    case OTokenToRestake.osETH:
      return OInceptionToken.inosETH;

    case OTokenToRestake.swETH:
      return OInceptionToken.inswETH;

    case OTokenToRestake.ETHx:
      return OInceptionToken.inETHx;

    case OTokenToRestake.sfrxETH:
      return OInceptionToken.insfrxETH;

    case OTokenToRestake.mETH:
      return OInceptionToken.inmETH;

    case OTokenToRestake.lsETH:
      return OInceptionToken.inlsETH;

    case OTokenToRestake.ETH:
      return OInceptionToken.inETH;

    case OTokenToRestake.EIGEN:
      return OInceptionToken.inEIGEN;

    case OTokenToRestake.tBTC:
      return OInceptionToken.intBTC;

    case OTokenToRestake.slisBNB:
      return OInceptionToken.inslisBNB;

    case OTokenToRestake.sFRAX:
      return OInceptionToken.insFRAX;

    case OTokenToRestake.wstETH:
      return OInceptionToken.inwstETHs;

    case OTokenToRestake.stETH:
    default:
      return OInceptionToken.instETH;
  }
}

/**
 * @param {TInceptionToken} token - inception token. E.g. `instETH`
 *
 * @return {TTokenToRestake} returns the native token. E.g. `stETH`
 */
export function getNativeToken(token: TInceptionToken): TTokenToRestake {
  switch (token) {
    case OInceptionToken.inrETH:
      return OTokenToRestake.rETH;

    case OInceptionToken.inankrETH:
      return OTokenToRestake.ankrETH;

    case OInceptionToken.incbETH:
      return OTokenToRestake.cbETH;

    case OInceptionToken.inwbETH:
      return OTokenToRestake.wBETH;

    case OInceptionToken.inoETH:
      return OTokenToRestake.oETH;

    case OInceptionToken.inosETH:
      return OTokenToRestake.osETH;

    case OInceptionToken.inswETH:
      return OTokenToRestake.swETH;

    case OInceptionToken.inETHx:
      return OTokenToRestake.ETHx;

    case OInceptionToken.insfrxETH:
      return OTokenToRestake.sfrxETH;

    case OInceptionToken.inmETH:
      return OTokenToRestake.mETH;

    case OInceptionToken.inlsETH:
      return OTokenToRestake.lsETH;

    case OInceptionToken.inETH:
      return OTokenToRestake.ETH;

    case OInceptionToken.inEIGEN:
      return OTokenToRestake.EIGEN;

    case OInceptionToken.inslisBNB:
      return OTokenToRestake.slisBNB;

    case OInceptionToken.intBTC:
      return OTokenToRestake.tBTC;

    case OInceptionToken.insFRAX:
      return OTokenToRestake.sFRAX;

    case OInceptionToken.inwstETHs:
      return OTokenToRestake.wstETH;

    case OInceptionToken.instETH:
    default:
      return OTokenToRestake.stETH;
  }
}

export function getBaseToken(
  token: TTokenToRestake | TInceptionToken,
): TBaseToken {
  switch (token) {
    case OTokenToRestake.EIGEN:
    case OInceptionToken.inEIGEN:
      return OBaseToken.EIGEN;
    case OTokenToRestake.sFRAX:
    case OInceptionToken.insFRAX:
      return OBaseToken.FRAX;
    case OTokenToRestake.slisBNB:
    case OInceptionToken.inslisBNB:
      return OBaseToken.BNB;
    case OTokenToRestake.tBTC:
    case OInceptionToken.intBTC:
      return OBaseToken.BTC;
    default:
      return OBaseToken.ETH;
  }
}
