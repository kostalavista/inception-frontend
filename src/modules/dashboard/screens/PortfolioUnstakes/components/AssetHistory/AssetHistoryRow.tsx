import { Box, Skeleton } from '@mui/material';
import BigNumber from 'bignumber.js';

import { DECIMAL_PLACES, ZERO } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { AssetHistoryCell } from './AssetHistoryCell';
import { ReactComponent as ArrowRightIcon } from './assets/arrow-right.svg';
import { Transaction } from './Transaction';
import { translation } from './translation';
import { useAssetHistoryStyles } from './useAssetHistoryStyles';

interface IAssetHistoryRowProps {
  date: Date;
  isLoading?: boolean;
  receiveAmount?: BigNumber;
  receiveToken: string;
  tx: string;
  unstakeAmount?: BigNumber;
  unstakeToken: string;
  isPending: boolean;
}

export function AssetHistoryRow({
  date,
  isLoading,
  receiveAmount = ZERO,
  receiveToken,
  tx,
  unstakeAmount = ZERO,
  unstakeToken,
  isPending,
}: IAssetHistoryRowProps): JSX.Element {
  const { classes } = useAssetHistoryStyles();
  const { keys, t } = useTranslation(translation);

  const unstakeAmountText = t('unit.token-value', {
    token: unstakeToken,
    value: unstakeAmount.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  const receiveAmountText = t('unit.token-value', {
    token: receiveToken,
    value: receiveAmount.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  const dateText = t('format.date', { value: date });

  const timeText = t('format.time-short', { value: date });

  const status = t(isPending ? keys.inProgress : keys.readyForClaim);

  return (
    <tr className={classes.row}>
      <AssetHistoryCell label={t(keys.amount)}>
        {isLoading ? (
          <Skeleton width={120} />
        ) : (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { sm: 1 },
              alignSelf: 'center',
            }}
          >
            {unstakeAmountText}

            <Box
              component={ArrowRightIcon}
              sx={{ height: { xs: 18, sm: 24 } }}
            />

            {receiveAmountText}
          </Box>
        )}
      </AssetHistoryCell>

      <AssetHistoryCell label={t(keys.txId)}>
        {isLoading ? <Skeleton width={130} /> : <Transaction hash={tx} />}
      </AssetHistoryCell>

      <AssetHistoryCell label={t(keys.date)}>
        {isLoading ? <Skeleton width={60} /> : `${dateText} ${timeText}`}
      </AssetHistoryCell>

      <AssetHistoryCell label={t(keys.status)}>
        {isLoading ? <Skeleton width={60} /> : status}
      </AssetHistoryCell>
    </tr>
  );
}
