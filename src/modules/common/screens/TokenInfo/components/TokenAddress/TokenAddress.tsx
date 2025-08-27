import CopyToClipboard from 'react-copy-to-clipboard';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, IconButton, Typography } from '@mui/material';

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
import { useTokenAddressStyles } from './useTokenAddressStyles';

interface ITokenAddressProps {
  address: string;
  chainId?: EEthereumNetworkId;
}

export function TokenAddress({
  address,
  chainId = ETH_NETWORK_BY_ENV,
}: ITokenAddressProps): JSX.Element {
  const { classes } = useTokenAddressStyles();
  const { keys, t } = useTranslation(translation);

  const shortAddress = getShortAddr(address, 8);
  const { isCopied, handleCopy } = useCopyClick();

  const explorerLink = getTxLinkByNetwork(address, chainId, 'token');

  return (
    <div className={classes.root}>
      <span className={classes.label}>{t(keys.tokenAddress)}</span>

      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Typography component="span" sx={{ display: { sm: 'none' } }}>
          {shortAddress}
        </Typography>

        <Typography
          component="span"
          sx={{ display: { xs: 'none', sm: 'block' } }}
        >
          {address}
        </Typography>

        <Tooltip title={isCopied ? t(keys.copied) : t(keys.copy)}>
          <span>
            <CopyToClipboard text={address} onCopy={handleCopy}>
              <IconButton className={classes.btn}>
                {isCopied ? (
                  <SuccessIcon className={classes.icon} />
                ) : (
                  <CopyIcon className={classes.icon} />
                )}
              </IconButton>
            </CopyToClipboard>
          </span>
        </Tooltip>

        <Tooltip title={t(keys.exporerTitle)}>
          <span>
            <IconButton
              className={classes.btn}
              href={explorerLink}
              rel="noreferrer"
              target="_blank"
            >
              <EternalLinkIcon className={classes.icon} />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    </div>
  );
}
