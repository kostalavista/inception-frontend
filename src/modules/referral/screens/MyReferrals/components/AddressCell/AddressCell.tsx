import { useMemo } from 'react';
import CopyToClipboard from 'react-copy-to-clipboard';
import { Box, IconButton } from '@mui/material';

import { ReactComponent as CopyIcon } from 'assets/icons/copy-icon.svg';
import { ReactComponent as EternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import { ReactComponent as SuccessIcon } from 'assets/icons/success-icon.svg';
import { Tooltip } from 'modules/common/components/Tooltip';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { useCopyClick } from 'modules/common/hooks/useCopyClick';
import { getShortAddr } from 'modules/common/utils/getShortAddr';
import { getTxLinkByNetwork } from 'modules/common/utils/getTxLinkByNetwork';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useAddressCellStyles } from './useAddressCellStyles';

interface IAddressCellProps {
  address: string;
}

export function AddressCell({ address }: IAddressCellProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useAddressCellStyles();
  const { isCopied, handleCopy } = useCopyClick();
  const shortAddress = useMemo(() => getShortAddr(address), [address]);

  const explorerLink = useMemo(
    () => getTxLinkByNetwork(address, ETH_NETWORK_BY_ENV, 'address'),
    [address],
  );

  return (
    <Box className={classes.root}>
      <Box sx={{ display: { md: 'none' } }}>{shortAddress}</Box>

      <Box sx={{ display: { xs: 'none', md: 'block' } }}>{address}</Box>

      <CopyToClipboard text={address} onCopy={handleCopy}>
        <IconButton
          disableRipple
          className={classes.button}
          sx={{ marginLeft: 'auto' }}
        >
          {isCopied ? (
            <SuccessIcon className={classes.icon} />
          ) : (
            <CopyIcon className={classes.icon} />
          )}
        </IconButton>
      </CopyToClipboard>

      <Tooltip title={t(keys.exporerTitle)} variant="outlined">
        <IconButton
          className={classes.button}
          href={explorerLink}
          rel="noreferrer"
          target="_blank"
        >
          <EternalLinkIcon className={classes.icon} />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
