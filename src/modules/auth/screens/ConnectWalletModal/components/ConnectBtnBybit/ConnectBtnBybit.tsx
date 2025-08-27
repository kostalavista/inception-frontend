import { useConnectBtnBybit } from '@ankr.com/provider';

import { WalletIcon } from 'modules/auth/components/WalletIcon';
import { useTranslation } from 'modules/i18n';

import { ConnectBtn, useConnectBtnAdapter } from '../ConnectBtn';
import { translation } from './translation';

export function ConnectBtnBybit(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const connectBtnData = useConnectBtnBybit();
  const props = useConnectBtnAdapter(connectBtnData);

  return (
    <ConnectBtn
      {...props}
      iconSlot={<WalletIcon wallet={connectBtnData.walletId} />}
      title={t(keys.title)}
    />
  );
}
