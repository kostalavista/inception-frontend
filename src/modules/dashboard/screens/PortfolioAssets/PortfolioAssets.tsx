import { useProviderConnect, useWalletConnectModal } from 'modules/auth';

import { AssetsTable } from './components/AssetsTable';
import { EmptyAssets } from './components/EmptyAssets';
import { usePortfolioAssets } from './hooks/usePortfolioAssets';

export function PortfolioAssets(): JSX.Element {
  const { isBalancePositive, isLoading } = usePortfolioAssets();
  const { isConnected } = useProviderConnect();
  const { handleOpen } = useWalletConnectModal();

  return !isConnected || !isBalancePositive ? (
    <EmptyAssets
      isConnected={isConnected}
      isLoading={isLoading}
      onConnectClick={handleOpen}
    />
  ) : (
    <AssetsTable />
  );
}
