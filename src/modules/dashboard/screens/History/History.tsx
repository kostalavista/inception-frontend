import { useProviderConnect, useWalletConnectModal } from 'modules/auth';

import { EmptyHistory } from './components/EmptyHistory';
import { HistoryTable } from './components/HistoryTable';
import { useHistoryData } from './hooks/useHistoryData';

export function History(): JSX.Element {
  const { isConnected } = useProviderConnect();
  const { history, isHistoryLoading } = useHistoryData();
  const { handleOpen } = useWalletConnectModal();

  const hasHistory = history.length > 0;

  return !isConnected || !hasHistory ? (
    <EmptyHistory
      isConnected={isConnected}
      isLoading={isHistoryLoading}
      onConnectClick={handleOpen}
    />
  ) : (
    <HistoryTable />
  );
}
