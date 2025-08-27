import { Box, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import EigenLogoUrl from 'assets/icons/eigen.png';
import { Button } from 'modules/common/components/Button';
import { DECIMAL_PLACES } from 'modules/common/const';
import { useClaimEigenAirdropMutation } from 'modules/dashboard/actions/claimEigenAirdrop';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useEigenClaimBannerStyles } from './useEigenClaimBannerStyles';

interface IClaimProps {
  balance: BigNumber;
}

export function Claim({ balance }: IClaimProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useEigenClaimBannerStyles();

  const [claim, { isLoading }] = useClaimEigenAirdropMutation();

  const handleClaim = () => claim();

  return (
    <div className={classes.claimBox}>
      <div className={classes.infoBox}>
        <div className={classes.iconBox}>
          <i className={classes.icon}>
            <Box
              component="img"
              src={EigenLogoUrl}
              sx={{ width: '1em', height: '1em' }}
            />
          </i>
        </div>

        <div>
          <Typography className={classes.fullTitle}>
            {t(keys.eigenlayer)}
          </Typography>

          <Typography className={classes.network}>
            <Typography>{t(keys.season2)}</Typography>
          </Typography>
        </div>
      </div>

      <Button
        disabled={isLoading}
        isLoading={isLoading}
        sx={{ fontSize: 18, minWidth: { lg: 170 } }}
        variant="contained"
        onClick={handleClaim}
      >
        {t(keys.claim, {
          balance: balance.decimalPlaces(DECIMAL_PLACES).toFormat(),
        })}
      </Button>
    </div>
  );
}
