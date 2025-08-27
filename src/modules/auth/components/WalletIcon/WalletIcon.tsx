import { EWalletId } from '@ankr.com/provider';

import { ReactComponent as BitgetIcon } from './assets/bitget-icon.svg';
import { ReactComponent as BybitIcon } from './assets/bybit-icon.svg';
import { ReactComponent as Coin98Icon } from './assets/coin98-icon.svg';
import { ReactComponent as MetaMaskIcon } from './assets/metamask-icon.svg';
import { ReactComponent as OkxIcon } from './assets/okx-icon.svg';
import { ReactComponent as TrustWalletIcon } from './assets/trust-wallet-icon.svg';
import { ReactComponent as WalletConnectIcon } from './assets/wallet-connect-icon.svg';
import { ReactComponent as DefaultWalletIcon } from './assets/wallet-icon.svg';
import { useWalletIconStyles } from './useWalletIconStyles';

interface IWalletIconProps {
  wallet?: string;
  title?: string;
}

export function WalletIcon({ wallet, title }: IWalletIconProps): JSX.Element {
  const { classes } = useWalletIconStyles();

  const commonProps = {
    className: classes.root,
    title,
  };

  const renderIcon = (wallet?: string): JSX.Element => {
    switch (wallet) {
      case EWalletId.injected:
        return <MetaMaskIcon {...commonProps} />;

      case 'walletconnect':
      case EWalletId.walletconnect:
        return <WalletConnectIcon {...commonProps} />;

      case EWalletId.trust:
        return <TrustWalletIcon {...commonProps} />;

      case EWalletId.coin98:
        return <Coin98Icon {...commonProps} />;

      case EWalletId.bitget:
        return <BitgetIcon {...commonProps} />;

      case EWalletId.bybit:
        return <BybitIcon {...commonProps} />;

      case EWalletId.okxwallet:
        return <OkxIcon {...commonProps} />;

      default:
        return <DefaultWalletIcon {...commonProps} />;
    }
  };

  return renderIcon(wallet);
}
