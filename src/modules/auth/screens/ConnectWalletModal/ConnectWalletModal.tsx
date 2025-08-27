import { Box, DialogContent, Typography } from '@mui/material';

import { useProviderConnect } from 'modules/auth/hooks/useProviderConnect';
import { useWalletConnectModal } from 'modules/auth/hooks/useWalletConnectModal';
import { Modal } from 'modules/common/components/Modal';
import { useDetectMobile } from 'modules/common/hooks/useDetectMobile';
import { useTranslation } from 'modules/i18n';

import { ConnectBtnBitget } from './components/ConnectBtnBitget';
import { ConnectBtnBybit } from './components/ConnectBtnBybit';
import { ConnectBtnCoin98 } from './components/ConnectBtnCoin98';
import { ConnectBtnMetaMask } from './components/ConnectBtnMetaMask';
import { ConnectBtnOkx } from './components/ConnectBtnOkx';
import { ConnectBtnTrustWallet } from './components/ConnectBtnTrustWallet';
import { ConnectBtnWalletConnect } from './components/ConnectBtnWalletConnect';
import { ConnectionLoading } from './components/ConnectionLoading';
import { translation } from './translation';
import { useConnectWalletModalStyles } from './useConnectWalletModalStyles';

export function ConnectWalletModal(): JSX.Element {
  const { isOpened, handleClose } = useWalletConnectModal();
  const isMobile = useDetectMobile();
  const { isLoading } = useProviderConnect();
  const { t, keys } = useTranslation(translation);
  const { classes } = useConnectWalletModalStyles();

  return (
    <Modal open={isOpened} onClose={handleClose}>
      {isLoading && <ConnectionLoading />}

      {!isLoading && (
        <>
          <Box mb={{ md: 2 }} px={2}>
            <Typography textAlign="center" variant="h2">
              {t(keys.connect)}
            </Typography>
          </Box>

          <DialogContent
            sx={{
              maxHeight: '60vh',
              px: { xs: 2, md: 5 },
            }}
          >
            <Box className={classes.buttons}>
              <ConnectBtnMetaMask />

              <ConnectBtnWalletConnect />

              {!isMobile && <ConnectBtnTrustWallet />}

              {!isMobile && <ConnectBtnCoin98 />}

              <ConnectBtnBitget />

              {!isMobile && <ConnectBtnBybit />}

              <ConnectBtnOkx />
            </Box>
          </DialogContent>
        </>
      )}
    </Modal>
  );
}
