import { Skeleton } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { Table } from './Table';
import { translation } from './translation';

export function ReferralRowSkeleton(): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <Table.TRow>
      <Table.TBodyCell label="#">
        <Skeleton width={60} />
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.wallet)}>
        <Skeleton width={400} />
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.firstRestake)}>
        <Skeleton width={200} />
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.referralTotems)}>
        <Skeleton width={170} />
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.myTotems)}>
        <Skeleton width={140} />
      </Table.TBodyCell>
    </Table.TRow>
  );
}
