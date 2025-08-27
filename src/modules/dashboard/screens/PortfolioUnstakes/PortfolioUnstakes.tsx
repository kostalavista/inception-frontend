import { useProviderConnect, useWalletConnectModal } from 'modules/auth';
import { useUnstakedAssets } from 'modules/dashboard/hooks/useUnstakedAssets';

import { EmptyUnstakes } from './components/EmptyUnstakes';
import { UnstakesList } from './components/UnstakesList';

export function PortfolioUnstakes(): JSX.Element | null {
  const { hasUnstakes, isLoading } = useUnstakedAssets();
  const { isConnected } = useProviderConnect();
  const { handleOpen } = useWalletConnectModal();

  return !isConnected || !hasUnstakes ? (
    <EmptyUnstakes
      isConnected={isConnected}
      isLoading={isLoading}
      onConnectClick={handleOpen}
    />
  ) : (
    <UnstakesList />
  );
}
