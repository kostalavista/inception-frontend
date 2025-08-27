import {
  useProviderConnect,
  useWalletConnectModal,
  WalletIcon,
} from 'modules/auth';
import { Button } from 'modules/common/components/Button';
import { useTranslation } from 'modules/i18n';
import { ConncectedWallet } from 'modules/layout/components/ConncectedWallet/ConncectedWallet';
import { Header } from 'modules/layout/components/Header';

import { Network } from '../Network';
import { translation } from './translation';
import { useDefaultHeaderStyles } from './useDefaultHeaderStyles';

export function DefaultHeader(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useDefaultHeaderStyles();

  const { handleOpen } = useWalletConnectModal();
  const { isConnected, walletId, address, walletName, disconnect } =
    useProviderConnect();

  const walletIcon = <WalletIcon wallet={walletId} />;

  return (
    <Header
      connectSlot={
        isConnected ? (
          <>
            <Network />

            <ConncectedWallet
              address={address}
              iconSlot={walletIcon}
              walletName={walletName}
              onDisconnectClick={disconnect}
            />
          </>
        ) : (
          <Button
            fullWidth
            className={classes.connectBtn}
            color="primary"
            variant="contained"
            onClick={handleOpen}
          >
            {t(keys.connect)}
          </Button>
        )
      }
      isWalletConnected={isConnected}
      walletIconSlot={isConnected ? walletIcon : undefined}
    />
  );
}
