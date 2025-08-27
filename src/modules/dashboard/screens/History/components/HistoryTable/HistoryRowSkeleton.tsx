import { Skeleton } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { Table as HistoryTable } from '../Table';
import { translation } from './translation';

export function HistoryRowSkeleton(): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <HistoryTable.TRow>
      <HistoryTable.TBodyCell label={t(keys.date)}>
        <Skeleton width={160} />
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.hash)}>
        <Skeleton width={150} />
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.event)}>
        <Skeleton width={60} />
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.sent)}>
        <Skeleton width={100} />
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.received)}>
        <Skeleton width={90} />
      </HistoryTable.TBodyCell>
    </HistoryTable.TRow>
  );
}
