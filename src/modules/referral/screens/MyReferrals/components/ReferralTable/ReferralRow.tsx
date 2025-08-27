import { ReactNode } from 'react';
import { Box } from '@mui/material';
import BigNumber from 'bignumber.js';
import format from 'date-fns/format';

import { useTranslation } from 'modules/i18n';
import { REFERRAL_SHARE_PERCENT } from 'modules/referral/const';

import { Table } from './Table';
import { translation } from './translation';

interface IReferralRowProps {
  index: number;
  date: number;
  totalTotems: BigNumber;
  addressSlot: ReactNode;
}

export function ReferralRow({
  index,
  addressSlot,
  date,
  totalTotems,
}: IReferralRowProps): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <Table.TRow bodyRow>
      <Table.TBodyCell label={<Box color="text.primary">#</Box>}>
        {index}
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.wallet)}>{addressSlot}</Table.TBodyCell>

      <Table.TBodyCell label={t(keys.firstRestake)}>
        <Box color="grey.700">{format(date, 'd.MM.yyyy HH:mm')}</Box>
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.referralTotems)}>
        {totalTotems.decimalPlaces(3).toFormat()}
      </Table.TBodyCell>

      <Table.TBodyCell label={t(keys.myTotems)}>
        {totalTotems
          .multipliedBy(REFERRAL_SHARE_PERCENT)
          .decimalPlaces(3)
          .toFormat()}
      </Table.TBodyCell>
    </Table.TRow>
  );
}
