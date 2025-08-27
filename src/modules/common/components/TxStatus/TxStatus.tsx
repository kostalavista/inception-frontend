import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Button, Paper, Typography } from '@mui/material';

import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { validateTxHash } from 'modules/common/utils/validateTxHash';
import { dashboardRouteConfig } from 'modules/dashboard';
import { useTranslation } from 'modules/i18n';

import { CloseButton } from '../CloseButton';
import { Quote } from '../Quote';
import { translation } from './translation';
import { TxStatusHash } from './TxStatusHash';
import { TxStatusInfoRow } from './TxStatusInfoRow';
import { useTxStatusStyles } from './useTxStatusStyles';

interface ITxStatusProps {
  closeLink?: string;
  infoText?: string;
  title?: string | JSX.Element;
  txHash?: string;
  children?: ReactNode;
  isLoading?: boolean;
  isError?: boolean;
  chainId?: EEthereumNetworkId;
}

export function TxStatus({
  closeLink,
  infoText,
  title,
  txHash,
  children,
  isLoading,
  isError,
  chainId = ETH_NETWORK_BY_ENV,
}: ITxStatusProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useTxStatusStyles();

  const hasTxHash = !!txHash;
  const isValidTxHash = validateTxHash(txHash);

  const isTxnFailed = isError && !isLoading;
  const withSubtitle = !isValidTxHash || !hasTxHash || isTxnFailed;

  return (
    <Paper className={classes.root}>
      <Typography className={classes.title} variant="h2">
        {title || t(keys.errorTitle)}
      </Typography>

      {withSubtitle && (
        <Typography className={classes.subTitle}>
          {!hasTxHash && t(keys.txHashNotFound)}

          {!isValidTxHash && hasTxHash && t(keys.txHashInvalid)}

          {hasTxHash && isValidTxHash && isTxnFailed && t(keys.checkStatus)}
        </Typography>
      )}

      <div className={classes.infoList}>
        {children}

        {hasTxHash && isValidTxHash && (
          <TxStatusInfoRow
            description={<TxStatusHash chainId={chainId} txHash={txHash} />}
            title={t(keys.txHash)}
          />
        )}
      </div>

      {infoText && <Quote className={classes.quote}>{infoText}</Quote>}

      <Button
        fullWidth
        color="primary"
        component={Link}
        size="large"
        to={dashboardRouteConfig.portfolio.generatePath()}
        variant="contained"
      >
        {t(keys.goToPortfolio)}
      </Button>

      {closeLink && (
        <CloseButton className={classes.closeBtn} link={closeLink} />
      )}
    </Paper>
  );
}
