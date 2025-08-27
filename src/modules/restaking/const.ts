import BigNumber from 'bignumber.js';

import {
  OExtraTokenToRestake,
  OTokenToRestake,
  TExtraTokenToRestake,
  TTokenToRestake,
} from 'modules/api';

export const APPROVE_CACHE_KEY = 'approve';
export const APPROVE_R_ETH_CACHE_KEY = 'approve-rETH';
export const APPROVE_ST_ETH_CACHE_KEY = 'approve-stETH';
export const DEPOSIT_CACHE_KEY = 'deposit';
export const ENSO_TRANSACTION_CACHE_KEY = 'enso-transaction';

export const MIN_RESTAKING_AMOUNT = new BigNumber(0.0001);

export const TOKEN_ADDRESS_DIALOG_ID = 'token-address-dialog';

export const LST_ORDER: (TTokenToRestake | TExtraTokenToRestake)[] = [
  OTokenToRestake.wstETH,
  OTokenToRestake.ETH,
  OExtraTokenToRestake.wETH,
  OTokenToRestake.stETH,
  OTokenToRestake.cbETH,
  OTokenToRestake.rETH,
  OTokenToRestake.sfrxETH,
  OTokenToRestake.wBETH,
  OTokenToRestake.mETH,
  OTokenToRestake.oETH,
  OTokenToRestake.swETH,
  OTokenToRestake.ETHx,
  OTokenToRestake.osETH,
  OTokenToRestake.lsETH,
  OExtraTokenToRestake.USDC,
  OExtraTokenToRestake.USDT,
  OExtraTokenToRestake.DAI,
  OTokenToRestake.ankrETH,
  OExtraTokenToRestake.woETH,
  OTokenToRestake.EIGEN,
  OTokenToRestake.tBTC,
  OTokenToRestake.slisBNB,
  OTokenToRestake.sFRAX,
];
