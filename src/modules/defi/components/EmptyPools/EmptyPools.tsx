import { EmptyState } from 'modules/common/components/EmptyState';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';

interface IEmptyPoolsProps {
  isLoading?: boolean;
}

export function EmptyPools({ isLoading }: IEmptyPoolsProps): JSX.Element {
  const { keys, t } = useTranslation(translation);

  return <EmptyState isLoading={isLoading} title={t(keys.title)} />;
}
