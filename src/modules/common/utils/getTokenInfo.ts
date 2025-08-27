import { OTokenToRestake, TTokenToRestake } from 'modules/api';

import {
  OTokenCategory,
  OTokenProtocol,
  OTokenType,
  TTokenCategory,
  TTokenProtocol,
  TTokenType,
} from '../types';

export interface ITokenInfo {
  type: TTokenType;
  protocols: TTokenProtocol[];
  category: TTokenCategory;
}

export function getTokensInfo(): Record<TTokenToRestake, ITokenInfo> {
  return {
    [OTokenToRestake.ETH]: {
      type: OTokenType.native,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.ETHx]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.ankrETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.cbETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.lsETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.mETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.oETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.osETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.rETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.sfrxETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.stETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.swETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.wBETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.eth,
    },
    [OTokenToRestake.EIGEN]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.altcoin,
    },
    [OTokenToRestake.tBTC]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.btc,
    },
    [OTokenToRestake.slisBNB]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.altcoin,
    },
    [OTokenToRestake.sFRAX]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.eigenlayer],
      category: OTokenCategory.altcoin,
    },
    [OTokenToRestake.wstETH]: {
      type: OTokenType.isolated,
      protocols: [OTokenProtocol.symbiotic],
      category: OTokenCategory.eth,
    },
  };
}
