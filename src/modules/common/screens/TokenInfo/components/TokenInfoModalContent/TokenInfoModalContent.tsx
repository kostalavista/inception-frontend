import React from 'react';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, Typography } from '@mui/material';

import { getNativeToken, TInceptionToken } from 'modules/api';
import { Button } from 'modules/common/components/Button';
import { DECIMAL_PLACES } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { TokenAddress } from '../TokenAddress';
import { translation } from './translation';
import { useTokenInfo } from './useTokenInfo';
import { useTokenInfoModalContentStyles } from './useTokenInfoModalContentStyles';

interface ITokenInfoModalContentProps {
  token: TInceptionToken;
  chainId?: EEthereumNetworkId;
}

export function TokenInfoModalContent({
  token,
  chainId,
}: ITokenInfoModalContentProps): JSX.Element {
  const { classes } = useTokenInfoModalContentStyles();
  const { keys, t } = useTranslation(translation);
  const nativeToken = getNativeToken(token);

  const { address, ratio, isAddtokenToWalletLoading, onAddTokenToWallet } =
    useTokenInfo(token, chainId);

  return (
    <div className={classes.root}>
      <Typography className={classes.title} variant="h1">
        {t(keys.title, { token })}
      </Typography>

      <Box sx={{ maxWidth: 600, m: '0 auto' }}>
        <Typography className={classes.text}>
          {t(keys.text, { nativeToken, token })}
        </Typography>

        <Typography className={classes.rateText}>
          {t(
            keys.rate,
            {
              ratio: ratio.decimalPlaces(DECIMAL_PLACES).toFormat(),
              token,
              nativeToken,
            },
            true,
          )}
        </Typography>
      </Box>

      <TokenAddress address={address} chainId={chainId} />

      <Button
        fullWidth
        className={classes.btn}
        disabled={isAddtokenToWalletLoading}
        isLoading={isAddtokenToWalletLoading}
        size="large"
        variant="contained"
        onClick={onAddTokenToWallet}
      >
        {t(keys.addToWallet)}
      </Button>
    </div>
  );
}
