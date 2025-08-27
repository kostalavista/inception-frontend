import { t } from 'modules/i18n';

import { OTokenType, TTokenType } from '../types';

export function getTokenTypeName(type: TTokenType): string {
  switch (type) {
    case OTokenType.isolated:
      return t('token-types.isolated');
    case OTokenType.native:
      return t('token-types.native');
    default:
      throw new Error('Unknown token type');
  }
}
