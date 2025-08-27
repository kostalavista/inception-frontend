import { useState } from 'react';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { IconButton } from '@mui/material';

import { TInceptionToken } from 'modules/api';
import { Tooltip } from 'modules/common/components/Tooltip';
import { useTranslation } from 'modules/i18n';

import { Modal } from '../../components/Modal';
import { TokenInfoModalContent } from './components/TokenInfoModalContent';
import { VerticalDotsIcon } from './components/VerticalDotsIcon';
import { translation } from './translation';

interface ITokenInfoProps {
  token: TInceptionToken;
  chainId?: EEthereumNetworkId;
}

export function TokenInfo({ token, chainId }: ITokenInfoProps): JSX.Element {
  const [isModalOpened, setModalOpened] = useState(false);
  const { keys, t } = useTranslation(translation);

  const handleOpen = () => setModalOpened(true);
  const handleClose = () => setModalOpened(false);

  return (
    <>
      <Tooltip title={t(keys.title, { token })}>
        <IconButton
          sx={{ fontSize: 20, m: theme => theme.spacing(-1, -1, -1, 0) }}
          onClick={handleOpen}
        >
          <VerticalDotsIcon />
        </IconButton>
      </Tooltip>

      <Modal
        open={isModalOpened}
        PaperProps={{
          sx: { maxWidth: 860 },
        }}
        onClose={handleClose}
      >
        <TokenInfoModalContent chainId={chainId} token={token} />
      </Modal>
    </>
  );
}
