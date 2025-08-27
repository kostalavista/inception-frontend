import React from 'react';

import { useTranslation } from 'modules/i18n';

import { Table } from '../Table';
import { translation } from './translation';

export function HistoryHeader(): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <Table.THead>
      <Table.THeadCell>{t(keys.date)}</Table.THeadCell>

      <Table.THeadCell>{t(keys.hash)}</Table.THeadCell>

      <Table.THeadCell>{t(keys.event)}</Table.THeadCell>

      <Table.THeadCell>{t(keys.sent)}</Table.THeadCell>

      <Table.THeadCell>{t(keys.received)}</Table.THeadCell>
    </Table.THead>
  );
}
