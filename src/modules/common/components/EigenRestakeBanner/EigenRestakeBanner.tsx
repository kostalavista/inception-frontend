import { Link } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';

import { OTokenToRestake } from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { NetworkIcon } from '../NetworkIcon';
import { TokenIcon } from '../TokenIcon';
import { translation } from './translation';
import { useEigenRestakeBannerStyles } from './useEigenRestakeBannerStyles';

export function EigenRestakeBanner(): JSX.Element | null {
  const { classes } = useEigenRestakeBannerStyles();
  const { t, keys } = useTranslation(translation);

  if (!availableTokens.EIGEN) return null;

  return (
    <Box className={classes.root}>
      <Box alignItems="center" display="flex" gap={2}>
        <Typography fontWeight={500} variant="h3">
          {t(keys.title)}
        </Typography>

        <Box alignItems="center" display="flex" gap={1.5}>
          <Box position="relative">
            <TokenIcon
              className={classes.tokenIcon}
              token={OTokenToRestake.EIGEN}
            />

            <NetworkIcon
              chainId={ETH_NETWORK_BY_ENV}
              className={classes.chainIcon}
            />
          </Box>

          <div>
            <Typography fontWeight={500} mb={0.5} variant="h5">
              {t(keys.eigenlayer)}
            </Typography>

            <Typography className={classes.chainText}>
              [{getChainTitleById(ETH_NETWORK_BY_ENV)}]
            </Typography>
          </div>
        </Box>
      </Box>

      <Button
        component={Link}
        sx={{ minWidth: { lg: 220 } }}
        to={restakingRouteConfig.restake.generatePath({
          token: OTokenToRestake.EIGEN,
        })}
        variant="contained"
      >
        {t(keys.restake)}
      </Button>
    </Box>
  );
}
