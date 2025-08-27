import { useConnectBtnTrust } from '@ankr.com/provider';

import { WalletIcon } from 'modules/auth/components/WalletIcon';
import { useTranslation } from 'modules/i18n';

import { ConnectBtn, useConnectBtnAdapter } from '../ConnectBtn';
import { translation } from './translation';

export function ConnectBtnTrustWallet(): JSX.Element | null {
  const { t, keys } = useTranslation(translation);
  const connectBtnData = useConnectBtnTrust();
  const props = useConnectBtnAdapter(connectBtnData);

  return (
    <ConnectBtn
      {...props}
      iconSlot={<WalletIcon wallet={connectBtnData.walletId} />}
      title={t(keys.title)}
    />
  );
}
