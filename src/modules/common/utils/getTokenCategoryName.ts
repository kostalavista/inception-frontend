import { t } from 'modules/i18n';

import { OTokenCategory, TTokenCategory } from '../types';

export function getTokenCategoryName(
  category: TTokenCategory,
  short?: boolean,
): string {
  const basePath = short ? 'token-categories.short' : 'token-categories';

  switch (category) {
    case OTokenCategory.eth:
      return t(`${basePath}.eth`);
    case OTokenCategory.btc:
      return t(`${basePath}.btc`);
    case OTokenCategory.altcoin:
      return t(`${basePath}.altcoin`);
    case OTokenCategory.stablecoin:
      return t(`${basePath}.stablecoin`);
    default:
      throw new Error('Unknown token category');
  }
}
