import { TBlockchain } from '@ankr.com/advanced-api/src/api/getLogs/types';
import { Address } from '@ankr.com/provider';

import { TTokenToRestake } from 'modules/api';

interface ITokensConfig {
  stEthToken: Address;
  instEthToken: Address;

  rEthToken: Address;
  inrEthToken: Address;

  ankrETHToken: Address;
  inankrETHToken: Address;

  cbEthToken: Address;
  incbEthToken: Address;

  wBETHToken: Address;
  inwbETHToken: Address;

  oETHToken: Address;
  inoETHToken: Address;

  osETHToken: Address;
  inosETHToken: Address;

  swETHToken: Address;
  inswETHToken: Address;

  ETHxToken: Address;
  inETHxToken: Address;

  sfrxEthToken: Address;
  insfrxEthToken: Address;

  mETHToken: Address;
  inmETHToken: Address;

  lsEthToken: Address;
  inlsEthToken: Address;

  eigenToken: Address;
  inEigenToken: Address;

  slisBNBToken: Address;
  inslisBNBToken: Address;

  tBTCToken: Address;
  intBTCToken: Address;

  sFRAXToken: Address;
  insFRAXToken: Address;

  wstETHToken: Address;
  inwstETHsToken: Address;

  daiToken: Address;
  usdcToken: Address;
  usdtToken: Address;
  wETHToken: Address;
  woETHToken: Address;
}

interface IVaultsConfig {
  /** Vault contract address for stETH */
  stVault: Address;
  /** Vault contract address for rETH */
  rVault: Address;
  ankrETHVault: Address;
  cbETHVault: Address;
  wBETHVault: Address;
  oETHVault: Address;
  osETHVault: Address;
  swEThVault: Address;
  ETHxVault: Address;
  sfrxEthVault: Address;
  mETHVault: Address;
  lsEthVault: Address;
  eigenVault: Address;
  slisBNBVault: Address;
  tBTCVault: Address;
  sFRAXVault: Address;
  ethVault: Address;
  wstETHVault: Address;
}

interface IXERC20Config {
  instEthXERC20: Address;
  inrEthXERC20: Address;
  inankrETHXERC20: Address;
  incbEthXERC20: Address;
  inwbETHXERC20: Address;
  inoETHXERC20: Address;
  inosETHXERC20: Address;
  inswETHXERC20: Address;
  inETHxXERC20: Address;
  insfrxEthXERC20: Address;
  inmETHXERC20: Address;
  inlsEthXERC20: Address;
  inEthXERC20: Address;
  insFRAXXERC20: Address;
  inslisBNBXERC20: Address;
  inwstETHsXERC20: Address;
}

interface IExtraContractConfig {
  osETHPool: Address;
  ETHxPool: Address;
  mEthPool: Address;

  slisBNBPool: Address;

  bridge: Address;

  eigenAirdrop: Address;
}

interface IGenesisConfig {
  inETHToken: Address;
  inETHPool: Address;
}

interface MetaConfig {
  blockchain: TBlockchain | string;
}

type BlockNumber = number;
type VaultStartBlock = Record<TTokenToRestake, BlockNumber>;

export type NetworkConfig = {
  contracts: ITokensConfig &
    IVaultsConfig &
    IXERC20Config &
    IExtraContractConfig &
    IGenesisConfig;
  startBlocks: VaultStartBlock;
  meta: MetaConfig;
};
