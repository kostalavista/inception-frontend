import { useMemo } from 'react';
import { useConnectBtnMetaMask } from '@ankr.com/provider';
import { Box } from '@mui/material';

import { WalletIcon } from 'modules/auth/components/WalletIcon';
import { Tooltip } from 'modules/common/components/Tooltip';
import { useTranslation } from 'modules/i18n';

import { ConnectBtn, useConnectBtnAdapter } from '../ConnectBtn';
import { translation } from './translation';

export function ConnectBtnMetaMask(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const {
    isDisabledByOtherWallets,
    isDisabledByTrustWallet,
    isRedefinedByCoin98,
    isDisabledByBitget,
    isDisabledByBybit,
    ...connectBtnData
  } = useConnectBtnMetaMask();
  const props = useConnectBtnAdapter(connectBtnData);

  const tooltip = useMemo(() => {
    if (isRedefinedByCoin98) {
      return t(keys.redefinedByCoin98);
    }

    if (isDisabledByBitget) {
      return t(keys.disabledByBitget);
    }

    if (isDisabledByOtherWallets) {
      return t(keys.disabledByOtherWallets);
    }

    if (isDisabledByTrustWallet) {
      return t(keys.disabledByTrustWallet);
    }

    if (isDisabledByBybit) {
      return t(keys.disabledByBybit);
    }

    return '';
  }, [
    keys,
    t,
    isRedefinedByCoin98,
    isDisabledByOtherWallets,
    isDisabledByTrustWallet,
    isDisabledByBitget,
    isDisabledByBybit,
  ]);

  return (
    <Tooltip title={tooltip}>
      <Box>
        <ConnectBtn
          {...props}
          iconSlot={<WalletIcon wallet={connectBtnData.walletId} />}
          title={t(keys.title)}
        />
      </Box>
    </Tooltip>
  );
}
