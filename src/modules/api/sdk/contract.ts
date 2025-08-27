import { Contract } from 'web3-eth-contract';

import {
  AnkrETHTokenABI,
  BridgeABI,
  CbEthTokenABI,
  EigenABI,
  EigenAirdropABI,
  IERC20,
  InceptionOmniVault,
  InceptionVault,
  inETHABI,
  LsEthTokenABI,
  REthToken,
  SfrxEthTokenABI,
  SwEthTokenABI,
  WBEthTokenABI,
  woETHABI,
  wstETHABI,
  xERC20ABI,
} from '../abi';
import {
  OExtraTokenToRestake,
  OInceptionToken,
  OTokenToRestake,
  TExtraTokenToRestake,
  TInceptionToken,
  TProvider,
  TTokenToRestake,
} from './types';
import { getBridgeAddress } from './utils/getBridgeAddress';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getTokenAddress } from './utils/getTokenAddress';
import { getVaultAddress } from './utils/getVaultAddress';
import { getXERC20Address } from './utils/getXERC20Address';

/**
 * Returns vault contract by token name.
 *
 * @param {TProvider} provider - Web3 provider.
 * @param {TTokenToRestake | TInceptionToken} token - Token name. Default: `stETH`.
 */
export function getVaultContract(
  provider: TProvider,
  token: TTokenToRestake | TInceptionToken = OTokenToRestake.stETH,
  isOmniVault = false,
): Contract {
  const address = getVaultAddress(provider.currentChain, token);

  return provider.createContract(
    isOmniVault ? InceptionOmniVault : InceptionVault,
    address,
  );
}

/**
 * Returns token contract by token name.
 *
 * @param {TProvider} provider - Web3 provider.
 * @param {TTokenToRestake | TInceptionToken | TExtraTokenToRestake} token - Token name.
 */
export function getTokenContract(
  provider: TProvider,
  token: TTokenToRestake | TInceptionToken | TExtraTokenToRestake,
): Contract {
  const tokenAddress = getTokenAddress(provider.currentChain, token);
  const tokenABI = getTokenABI(token);

  return provider.createContract(tokenABI, tokenAddress);
}

/**
 * Returns Bridge contract by token name.
 *
 * @param {TProvider} provider - Web3 provider.
 */
export function getBridgeContract(provider: TProvider): Contract {
  const address = getBridgeAddress(provider.currentChain);

  return provider.createContract(BridgeABI, address);
}

/**
 * Returns xERC20 contract by token name.
 *
 * @param {TProvider} provider - Web3 provider.
 */
export function getXERC20Contract(
  provider: TProvider,
  token: TInceptionToken,
): Contract {
  const address = getXERC20Address(provider.currentChain, token);

  return provider.createContract(xERC20ABI, address);
}

export function getEigenAirdropContract(provider: TProvider): Contract {
  const {
    contracts: { eigenAirdrop },
  } = getNetworkConfig(provider.currentChain);

  return provider.createContract(EigenAirdropABI, eigenAirdrop);
}

function getTokenABI(
  token: TTokenToRestake | TInceptionToken | TExtraTokenToRestake,
) {
  switch (token) {
    case OTokenToRestake.ankrETH:
      return AnkrETHTokenABI;
    case OTokenToRestake.rETH:
      return REthToken;
    case OTokenToRestake.cbETH:
      return CbEthTokenABI;
    case OTokenToRestake.wBETH:
      return WBEthTokenABI;
    case OTokenToRestake.swETH:
      return SwEthTokenABI;
    case OTokenToRestake.sfrxETH:
    case OTokenToRestake.sFRAX:
      return SfrxEthTokenABI;
    case OTokenToRestake.lsETH:
      return LsEthTokenABI;
    case OTokenToRestake.wstETH:
      return wstETHABI;
    case OExtraTokenToRestake.woETH:
      return woETHABI;
    case OInceptionToken.inETH:
      return inETHABI;
    case OTokenToRestake.EIGEN:
      return EigenABI;
    default:
      return IERC20;
  }
}
