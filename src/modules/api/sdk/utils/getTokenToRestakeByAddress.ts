import Web3 from 'web3';

import { ETH_NETWORK_BY_ENV, ZERO_ADDRESS } from 'modules/common/const';

import {
  OExtraTokenToRestake,
  OTokenToRestake,
  TExtraTokenToRestake,
  TTokenToRestake,
} from '../types';
import { getNetworkConfig } from './getNetworkConfig';

export function getTokenToRestakeByAddress(
  address: string,
): TTokenToRestake | TExtraTokenToRestake | null {
  const {
    contracts: {
      stEthToken,
      rEthToken,
      ankrETHToken,
      cbEthToken,
      wBETHToken,
      oETHToken,
      osETHToken,
      swETHToken,
      ETHxToken,
      sfrxEthToken,
      mETHToken,
      lsEthToken,
      eigenToken,
      tBTCToken,
      slisBNBToken,
      sFRAXToken,
      daiToken,
      usdcToken,
      usdtToken,
      wETHToken,
      wstETHToken,
      woETHToken,
    },
  } = getNetworkConfig(ETH_NETWORK_BY_ENV);

  if (address === ZERO_ADDRESS) return OTokenToRestake.ETH;

  const checksumAddress = Web3.utils.toChecksumAddress(address);

  switch (checksumAddress) {
    case Web3.utils.toChecksumAddress(stEthToken):
      return OTokenToRestake.stETH;
    case Web3.utils.toChecksumAddress(rEthToken):
      return OTokenToRestake.rETH;
    case Web3.utils.toChecksumAddress(ankrETHToken):
      return OTokenToRestake.ankrETH;
    case Web3.utils.toChecksumAddress(cbEthToken):
      return OTokenToRestake.cbETH;
    case Web3.utils.toChecksumAddress(wBETHToken):
      return OTokenToRestake.wBETH;
    case Web3.utils.toChecksumAddress(oETHToken):
      return OTokenToRestake.oETH;
    case Web3.utils.toChecksumAddress(osETHToken):
      return OTokenToRestake.osETH;
    case Web3.utils.toChecksumAddress(swETHToken):
      return OTokenToRestake.swETH;
    case Web3.utils.toChecksumAddress(ETHxToken):
      return OTokenToRestake.ETHx;
    case Web3.utils.toChecksumAddress(sfrxEthToken):
      return OTokenToRestake.sfrxETH;
    case Web3.utils.toChecksumAddress(mETHToken):
      return OTokenToRestake.mETH;
    case Web3.utils.toChecksumAddress(lsEthToken):
      return OTokenToRestake.lsETH;
    case Web3.utils.toChecksumAddress(eigenToken):
      return OTokenToRestake.EIGEN;
    case Web3.utils.toChecksumAddress(tBTCToken):
      return OTokenToRestake.tBTC;
    case Web3.utils.toChecksumAddress(slisBNBToken):
      return OTokenToRestake.slisBNB;
    case Web3.utils.toChecksumAddress(sFRAXToken):
      return OTokenToRestake.sFRAX;
    case Web3.utils.toChecksumAddress(wstETHToken):
      return OTokenToRestake.wstETH;
    case Web3.utils.toChecksumAddress(daiToken):
      return OExtraTokenToRestake.DAI;
    case Web3.utils.toChecksumAddress(usdtToken):
      return OExtraTokenToRestake.USDT;
    case Web3.utils.toChecksumAddress(usdcToken):
      return OExtraTokenToRestake.USDC;
    case Web3.utils.toChecksumAddress(wETHToken):
      return OExtraTokenToRestake.wETH;
    case Web3.utils.toChecksumAddress(woETHToken):
      return OExtraTokenToRestake.woETH;
    default:
      return null;
  }
}
