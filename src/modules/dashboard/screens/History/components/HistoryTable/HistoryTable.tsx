import { Button } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { Table } from '../Table';
import { HistoryHeader } from './HistoryHeader';
import { HistoryRow } from './HistoryRow';
import { HistoryRowSkeleton } from './HistoryRowSkeleton';
import { useHistory } from './hooks/useHistory';
import { translation } from './translation';

export function HistoryTable(): JSX.Element | null {
  const { t, keys } = useTranslation(translation);

  const {
    history,
    isHistoryError,
    isShowMoreButtonShown,
    isHistoryLoading,
    onShowMoreClick,
  } = useHistory();

  if (isHistoryError) {
    return null;
  }

  return (
    <>
      <Table>
        <HistoryHeader />

        <Table.TBody>
          {isHistoryLoading && <HistoryRowSkeleton />}

          {history.map(
            ({ date, eventName, txHash, amounts, token, chainId }) => (
              <HistoryRow
                key={txHash}
                amounts={amounts}
                chainId={chainId}
                date={date}
                eventName={eventName}
                token={token}
                txHash={txHash}
              />
            ),
          )}
        </Table.TBody>
      </Table>

      {isShowMoreButtonShown && (
        <Button
          fullWidth
          color="secondary"
          sx={{
            marginTop: theme => theme.spacing(3),
            fontSize: theme => theme.typography.pxToRem(18),
          }}
          variant="contained"
          onClick={onShowMoreClick}
        >
          {t(keys.showMore)}
        </Button>
      )}
    </>
  );
}
