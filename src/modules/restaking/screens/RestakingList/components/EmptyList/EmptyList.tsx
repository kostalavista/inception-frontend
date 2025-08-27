import { EmptyState } from 'modules/common/components/EmptyState';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';

interface IEmptyListProps {
  isLoading?: boolean;
}

export function EmptyList({ isLoading }: IEmptyListProps): JSX.Element {
  const { keys, t } = useTranslation(translation);

  return <EmptyState isLoading={isLoading} title={t(keys.title)} />;
}
