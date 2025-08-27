import { Box } from '@mui/material';

import { IHistoryEvent } from 'modules/api';
import { getShortAddr } from 'modules/common/utils/getShortAddr';
import { getTxLinkByNetwork } from 'modules/common/utils/getTxLinkByNetwork';
import { useTranslation } from 'modules/i18n';

import { Table as HistoryTable } from '../Table';
import { useEventAmounts } from './hooks/useEventAmounts';
import { useHistoryEventName } from './hooks/useHistoryEventName';
import { translation } from './translation';

export function HistoryRow({
  txHash,
  eventName,
  date,
  amounts,
  token,
  chainId,
}: IHistoryEvent): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const historyEventName = useHistoryEventName(eventName);
  const { sent, received } = useEventAmounts(amounts, eventName, token);

  const link = getTxLinkByNetwork(txHash, chainId);
  const shortHash = getShortAddr(txHash, 8);

  const formattedDate = t('format.date', { value: date });
  const time = t('format.time-short', { value: date });

  return (
    <HistoryTable.TRow>
      <HistoryTable.TBodyCell label={t(keys.date)}>
        {`${formattedDate}, ${time}`}
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.hash)}>
        <Box
          component="a"
          href={link}
          rel="noreferrer"
          sx={{
            textDecoration: 'none',
            color: 'inherit',
            '&:hover': {
              textDecoration: 'underline',
            },
          }}
          target="_blank"
          title={t(keys.openInExplorer)}
        >
          {shortHash}
        </Box>
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.event)}>
        {historyEventName}
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.sent)}>
        {sent}
      </HistoryTable.TBodyCell>

      <HistoryTable.TBodyCell label={t(keys.received)}>
        {received}
      </HistoryTable.TBodyCell>
    </HistoryTable.TRow>
  );
}
