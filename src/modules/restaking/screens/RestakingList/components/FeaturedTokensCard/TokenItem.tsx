import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { TTokenToRestake } from 'modules/api';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useFeaturedTokensCardStyles } from './useFeaturedTokensCardStyles';

interface ITokenItemProps {
  token: TTokenToRestake;
  protocolsSlot: ReactNode;
  pointsSlot?: ReactNode;
  apr?: BigNumber;
  link: string;
}

export function TokenItem({
  token,
  protocolsSlot,
  pointsSlot,
  apr,
  link,
}: ITokenItemProps): JSX.Element {
  const { classes, cx } = useFeaturedTokensCardStyles();
  const { keys, t } = useTranslation(translation);

  return (
    <div className={cx(classes.token, 'embla__slide')}>
      <div>
        <div className={classes.tokenInfo}>
          <TokenIcon className={classes.tokenIcon} token={token} />

          <Typography fontSize={14}>{token}</Typography>
        </div>

        <Box display="flex" gap={2}>
          <div>
            <Typography fontSize={12} mb={1}>
              {t(keys.exposure)}
            </Typography>

            {protocolsSlot}
          </div>

          {pointsSlot && (
            <div>
              <Typography fontSize={12} mb={1}>
                {t(keys.points)}
              </Typography>

              {pointsSlot}
            </div>
          )}
        </Box>
      </div>

      <Box
        display="flex"
        flexDirection="column"
        height="100%"
        justifyContent="flex-end"
      >
        {apr && (
          <div className={classes.aprBox}>
            <Typography className={classes.aprLabel}>{t(keys.apr)}</Typography>

            <Typography className={classes.apr}>
              {t('unit.percentage-value', {
                value: apr.decimalPlaces(2).toFormat(),
              })}
            </Typography>
          </div>
        )}

        <Button
          fullWidth
          className={classes.restakeButton}
          component={Link}
          to={link}
          variant="contained"
        >
          {t(keys.restake)}
        </Button>
      </Box>
    </div>
  );
}
