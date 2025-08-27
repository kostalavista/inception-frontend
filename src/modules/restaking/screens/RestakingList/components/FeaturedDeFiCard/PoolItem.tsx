import { ReactNode } from 'react';
import { Box, Button, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useFeaturedDeFiCardStyles } from './useFeaturedDeFiCardStyles';

interface IPoolItemProps {
  apr?: BigNumber;
  link: string;
  titleSlot: ReactNode;
  protocolSlot?: ReactNode;
  chainSlot?: ReactNode;
}

export function PoolItem({
  titleSlot,
  protocolSlot,
  chainSlot,
  apr,
  link,
}: IPoolItemProps): JSX.Element {
  const { classes, cx } = useFeaturedDeFiCardStyles();
  const { keys, t } = useTranslation(translation);

  return (
    <div className={cx(classes.pool, 'embla__slide')}>
      <div>
        <div className={classes.poolInfo}>{titleSlot}</div>

        <Box display="flex" gap={2}>
          {protocolSlot && (
            <div>
              <Typography fontSize={12} mb={1}>
                {t(keys.protocol)}
              </Typography>

              {protocolSlot}
            </div>
          )}

          {chainSlot && (
            <div>
              <Typography fontSize={12} mb={1}>
                {t(keys.chain)}
              </Typography>

              {chainSlot}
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
          href={link}
          rel="noreferrer"
          target="_blank"
          variant="contained"
        >
          {t(keys.restake)}
        </Button>
      </Box>
    </div>
  );
}
