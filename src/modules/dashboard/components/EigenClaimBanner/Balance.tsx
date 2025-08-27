import { Link } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, Button, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import EigenLogoUrl from 'assets/icons/eigen.png';
import { OTokenToRestake } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { DECIMAL_PLACES, DECIMAL_PLACES_USD } from 'modules/common/const';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { translation } from './translation';
import { useEigenClaimBannerStyles } from './useEigenClaimBannerStyles';

interface IBalanceProps {
  balance: BigNumber;
  balanceUsd: BigNumber;
  chainId: EEthereumNetworkId;
}

export function Balance({
  balance,
  balanceUsd,
  chainId,
}: IBalanceProps): JSX.Element {
  const { classes } = useEigenClaimBannerStyles();
  const { t, keys } = useTranslation(translation);
  const { isConnected } = useProviderConnect();

  return (
    <div className={classes.balanceBox}>
      <div className={classes.infoBox}>
        <div className={classes.iconBox}>
          <i className={classes.icon}>
            <Box
              component="img"
              src={EigenLogoUrl}
              sx={{ width: '1em', height: '1em' }}
            />
          </i>

          <i className={classes.chainIcon}>
            <NetworkIcon chainId={chainId} />
          </i>
        </div>

        <div className={classes.tokenNameBox}>
          <Typography className={classes.fullTitle}>
            {getTokenNameById(OTokenToRestake.EIGEN)}
          </Typography>

          <Typography className={classes.network}>
            {getChainTitleById(chainId)}
          </Typography>
        </div>
      </div>

      <div className={classes.balanceValue}>
        <Typography className={classes.fullTitle}>
          {isConnected
            ? balance.decimalPlaces(DECIMAL_PLACES).toFormat()
            : '--'}
        </Typography>

        <Typography className={classes.balanceUsdValue}>
          {t('unit.usd-value', {
            value: balanceUsd.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
          })}
        </Typography>
      </div>

      <Button
        className={classes.restakeButton}
        component={Link}
        to={restakingRouteConfig.restake.generatePath({
          token: OTokenToRestake.EIGEN,
        })}
        variant="contained"
      >
        {t(keys.restake)}
      </Button>
    </div>
  );
}
