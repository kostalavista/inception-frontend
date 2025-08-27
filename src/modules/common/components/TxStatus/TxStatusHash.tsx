import { useMemo } from 'react';
import CopyToClipboard from 'react-copy-to-clipboard';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { IconButton } from '@mui/material';

import { ReactComponent as CopyIcon } from 'assets/icons/copy-icon.svg';
import { ReactComponent as EternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import { ReactComponent as SuccessIcon } from 'assets/icons/success-icon.svg';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { useCopyClick } from 'modules/common/hooks/useCopyClick';
import { getShortAddr } from 'modules/common/utils/getShortAddr';
import { getTxLinkByNetwork } from 'modules/common/utils/getTxLinkByNetwork';
import { useTranslation } from 'modules/i18n';

import { Tooltip } from '../Tooltip';
import { translation } from './translation';
import { useTxStatusStyles } from './useTxStatusStyles';

interface ITxStatusHashProps {
  txHash: string;
  chainId?: EEthereumNetworkId;
}

export function TxStatusHash({
  txHash,
  chainId = ETH_NETWORK_BY_ENV,
}: ITxStatusHashProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useTxStatusStyles();
  const { isCopied, handleCopy } = useCopyClick();
  const shortHash = useMemo(() => getShortAddr(txHash, 8), [txHash]);

  const explorerLink = useMemo(
    () => getTxLinkByNetwork(txHash, chainId),
    [txHash, chainId],
  );

  return (
    <span className={classes.txHash}>
      {shortHash}

      <Tooltip
        title={isCopied ? t(keys.copied) : t(keys.copy)}
        variant="outlined"
      >
        <span className={classes.txHashBtnPlace}>
          <CopyToClipboard text={txHash} onCopy={handleCopy}>
            <IconButton className={classes.txHashBtn}>
              {isCopied ? (
                <SuccessIcon className={classes.txHashIcon} />
              ) : (
                <CopyIcon className={classes.txHashIcon} />
              )}
            </IconButton>
          </CopyToClipboard>
        </span>
      </Tooltip>

      <Tooltip title={t(keys.exporerTitle)} variant="outlined">
        <span className={classes.txHashBtnPlace}>
          <IconButton
            className={classes.txHashBtn}
            href={explorerLink}
            rel="noreferrer"
            target="_blank"
          >
            <EternalLinkIcon className={classes.txHashIcon} />
          </IconButton>
        </span>
      </Tooltip>
    </span>
  );
}
