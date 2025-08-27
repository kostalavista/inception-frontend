import { useMemo } from 'react';
import CopyToClipboard from 'react-copy-to-clipboard';
import { IconButton } from '@mui/material';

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
import { useAssetHistoryStyles } from './useAssetHistoryStyles';

interface ITransactionProps {
  hash: string;
}

export function Transaction({ hash }: ITransactionProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useAssetHistoryStyles();
  const { isCopied, handleCopy } = useCopyClick();
  const shortHash = useMemo(() => getShortAddr(hash), [hash]);

  const explorerLink = useMemo(
    () => getTxLinkByNetwork(hash, ETH_NETWORK_BY_ENV),
    [hash],
  );

  return (
    <span className={classes.txHash}>
      {shortHash}

      <Tooltip title={isCopied ? t(keys.copied) : t(keys.copy)}>
        <span>
          <CopyToClipboard text={hash} onCopy={handleCopy}>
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

      <Tooltip title={t(keys.exporerTitle)}>
        <span>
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
