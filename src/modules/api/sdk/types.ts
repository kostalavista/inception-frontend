import { IEventData } from '@ankr.com/advanced-api';
import {
  EthereumWeb3KeyProvider,
  Web3KeyReadProvider,
} from '@ankr.com/provider';

export type TWriteProvider = EthereumWeb3KeyProvider;
export type TReadProvider = Web3KeyReadProvider;
export type TProvider = TWriteProvider | TReadProvider;

/**
 * Tokens that can be restaked with our service.
 */
export const OTokenToRestake = {
  stETH: 'stETH',
  rETH: 'rETH',
  ankrETH: 'ankrETH',
  cbETH: 'cbETH',
  wBETH: 'wBETH',
  oETH: 'oETH',
  osETH: 'osETH',
  swETH: 'swETH',
  ETHx: 'ETHx',
  sfrxETH: 'sfrxETH',
  mETH: 'mETH',
  lsETH: 'lsETH',
  ETH: 'ETH',
  EIGEN: 'EIGEN',
  slisBNB: 'slisBNB',
  tBTC: 'tBTC',
  sFRAX: 'sFRAX',
  wstETH: 'wstETH',
} as const;

/**
 * Tokens that can be restaked with our service.
 */
export type TTokenToRestake =
  (typeof OTokenToRestake)[keyof typeof OTokenToRestake];

export const OInceptionToken = {
  instETH: 'instETH',
  inrETH: 'inrETH',
  inankrETH: 'inankrETH',
  incbETH: 'incbETH',
  inwbETH: 'inwbETH',
  inoETH: 'inoETH',
  inosETH: 'inosETH',
  inswETH: 'inswETH',
  inETHx: 'inETHx',
  insfrxETH: 'insfrxETH',
  inmETH: 'inmETH',
  inlsETH: 'inlsETH',
  inETH: 'inETH',
  inEIGEN: 'inEIGEN',
  inslisBNB: 'inslisBNB',
  intBTC: 'intBTC',
  insFRAX: 'insFRAX',
  inwstETHs: 'inwstETHs',
} as const;

export type TInceptionToken =
  (typeof OInceptionToken)[keyof typeof OInceptionToken];

export const OExtraTokenToRestake = {
  USDC: 'USDC',
  USDT: 'USDT',
  DAI: 'DAI',
  wETH: 'wETH',
  woETH: 'woETH',
} as const;
export type TExtraTokenToRestake =
  (typeof OExtraTokenToRestake)[keyof typeof OExtraTokenToRestake];

export const OBaseToken = {
  ETH: 'ETH',
  FRAX: 'FRAX',
  EIGEN: 'EIGEN',
  BTC: 'BTC',
  BNB: 'BNB',
} as const;
export type TBaseToken = (typeof OBaseToken)[keyof typeof OBaseToken];

export interface IPastEventData extends IEventData {
  timestamp: number;
}

export interface IUnstakeEventReturnValues {
  /** Amount that was unstaked */
  iShares: string;
  owner: string;
  receiver: string;
  /** Result amount in the native token */
  amount: string;
  sender: string;
  fee?: string;
}

// todo: improve interface, here is only expected values
export interface IClaimEventReturnValues {
  amount: string;
  receiver: string;
  sender: string;
}

export interface IRestakeEventReturnValues {
  /** Result amount in the inception token */
  iShares: string;
  sender: string;
  /** Amount that was staked in the native token */
  amount: string;
  receiver: string;
}

export interface ITokenPoint {
  name: string;
  logo: string;
  multiplier?: string;
  isTotems?: boolean;
}

export interface ILifiTransactionRequest {
  chainId: number;
  data: string;
  from: string;
  gasLimit: string;
  gasPrice: string;
  to: string;
  value: string;
}

export interface IEnsoTransactionRequest {
  chainId: number;
  data: string;
  from: string;
  gasLimit: string;
  to: string;
  value: string;
}

export const OWithdrawMethod = {
  flashWithdraw: 'flashWithdraw',
  withdraw: 'withdraw',
} as const;

export type TWithdrawMethod =
  (typeof OWithdrawMethod)[keyof typeof OWithdrawMethod];
