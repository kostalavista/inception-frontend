import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import {
  selectReferralFilters,
  setSortKey,
  setSortOrder,
} from '../../store/referralFilters';
import { OSortKey, TSortKey } from '../../types';
import { Table } from './Table';
import { translation } from './translation';

export function ReferralHeader(): JSX.Element {
  const dispatch = useDispatch();
  const { t, keys } = useTranslation(translation);

  const { sortKey, sortOrder } = useSelector(selectReferralFilters);

  const handleSort = useCallback(
    (key: TSortKey) => {
      if (key === sortKey) {
        dispatch(setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'));
      } else {
        dispatch(setSortKey(key));
        dispatch(setSortOrder('asc'));
      }
    },
    [sortKey, sortOrder, dispatch],
  );

  return (
    <Table.THead>
      <Table.TRow>
        <Table.THeadCell>
          <Box color="text.primary">#</Box>
        </Table.THeadCell>

        <Table.THeadCell>{t(keys.wallet)}</Table.THeadCell>

        <Table.THeadCell>
          <Table.TSortLabel
            active={sortKey === OSortKey.firstRegistered}
            direction={sortKey === OSortKey.firstRegistered ? sortOrder : 'asc'}
            onClick={() => handleSort(OSortKey.firstRegistered)}
          >
            {t(keys.firstRestake)}
          </Table.TSortLabel>
        </Table.THeadCell>

        <Table.THeadCell>
          <Table.TSortLabel
            active={sortKey === OSortKey.totalPoints}
            direction={sortKey === OSortKey.totalPoints ? sortOrder : 'asc'}
            onClick={() => handleSort(OSortKey.totalPoints)}
          >
            {t(keys.referralTotems)}
          </Table.TSortLabel>
        </Table.THeadCell>

        <Table.THeadCell>
          <Table.TSortLabel
            active={sortKey === OSortKey.myPoints}
            direction={sortKey === OSortKey.myPoints ? sortOrder : 'asc'}
            onClick={() => handleSort(OSortKey.myPoints)}
          >
            {t(keys.myTotems)}
          </Table.TSortLabel>
        </Table.THeadCell>
      </Table.TRow>
    </Table.THead>
  );
}
