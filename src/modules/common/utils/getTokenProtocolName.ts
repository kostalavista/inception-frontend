// interface IgetTokenNameById {}

import { t } from 'modules/i18n';

import { OTokenProtocol, TTokenProtocol } from '../types';

export const getTokenProtocolName = (protocol: TTokenProtocol): string => {
  switch (protocol) {
    case OTokenProtocol.eigenlayer:
      return t('token-protocols.eigenlayer');
    case OTokenProtocol.symbiotic:
      return t('token-protocols.symbiotic');
    default:
      return protocol;
  }
};
