import { useSelector } from 'react-redux';

import { EmptyState } from 'modules/common/components/EmptyState';
import { getTokenCategoryName } from 'modules/common/utils/getTokenCategoryName';
import { useTranslation } from 'modules/i18n';
import { selectAppMode } from 'modules/layout/store/appMode';

import { translation } from './translation';

export function UnstakingNotAvailable(): JSX.Element {
  const appMode = useSelector(selectAppMode);
  const { t, keys } = useTranslation(translation);
  const categoryName = getTokenCategoryName(appMode.tokenCategory);

  return (
    <EmptyState
      text={t(
        keys.text,
        {
          category: categoryName,
        },
        true,
      )}
      title={t(keys.title, {
        category: categoryName,
      })}
    />
  );
}
