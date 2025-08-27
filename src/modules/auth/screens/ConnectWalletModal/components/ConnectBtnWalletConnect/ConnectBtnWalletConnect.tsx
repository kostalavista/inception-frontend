import { useCallback } from 'react';
import { EWalletId } from '@ankr.com/provider';

import { WalletIcon } from 'modules/auth/components/WalletIcon';
import { useProviderConnect } from 'modules/auth/hooks/useProviderConnect';
import { useTranslation } from 'modules/i18n';

import { ConnectBtn } from '../ConnectBtn';
import { translation } from './translation';

const walletId = EWalletId.walletconnect;

export function ConnectBtnWalletConnect(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { connect, isLoading, isConnected } = useProviderConnect();
  const handleClick = useCallback(() => connect(walletId), [connect]);

  return (
    <ConnectBtn
      iconSlot={<WalletIcon wallet={walletId} />}
      isDisabled={isLoading || isConnected}
      title={t(keys.title)}
      onClick={handleClick}
    />
  );
}
