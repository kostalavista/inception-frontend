// interface IgetTokenNameById {}

import {
  OInceptionToken,
  OTokenToRestake,
  TExtraTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { t } from 'modules/i18n';

/**
 * Returns token name by id
 * @example
 * getTokenNameById(OTokenToRestake.rETH) // 'rETH'
 */
export const getTokenNameById = (
  tokenId: TTokenToRestake | TInceptionToken | TExtraTokenToRestake,
): string => {
  switch (tokenId) {
    case OTokenToRestake.rETH:
      return t('unit.r-eth');
    case OTokenToRestake.stETH:
      return t('unit.st-eth');
    case OInceptionToken.inrETH:
      return t('unit.inr-eth');
    case OInceptionToken.instETH:
      return t('unit.inst-eth');
    case OTokenToRestake.ankrETH:
      return t('unit.ankr-eth');
    case OInceptionToken.inankrETH:
      return t('unit.inankr-eth');
    default:
      return tokenId;
  }
};
