import { Box, Skeleton } from '@mui/material';
import BigNumber from 'bignumber.js';

import {
  DECIMAL_PLACES,
  DECIMAL_PLACES_SHORT,
  DECIMAL_PLACES_USD,
  ZERO,
} from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useAssetsTableStyles } from './useAssetsTableStyles';

interface IAssetsTableItemContentProps {
  apr?: BigNumber;
  aprTooltipSlot?: JSX.Element;
  balance?: BigNumber;
  tokenPriceUsd?: BigNumber;
  isSecondToken?: boolean;
  logoSlot: JSX.Element;
  isLoading?: boolean;
}

export function AssetsTableItemContent({
  apr = ZERO,
  aprTooltipSlot,
  balance = ZERO,
  tokenPriceUsd = ZERO,
  logoSlot,
  isSecondToken,
  isLoading,
}: IAssetsTableItemContentProps): JSX.Element {
  const { classes, cx } = useAssetsTableStyles();
  const { keys, t } = useTranslation(translation);

  const balanceUsd = tokenPriceUsd.multipliedBy(balance);

  const aprText = apr.isZero()
    ? '--'
    : t('unit.percentage-value', {
        value: apr.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
      });

  const balanceUsdText = t('unit.usd-value', {
    value: balanceUsd.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
  });

  const tokenPriceUsdText = tokenPriceUsd.isZero()
    ? '--'
    : t('unit.usd-value', {
        value: tokenPriceUsd.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
      });

  return (
    <ul className={cx(classes.row, isSecondToken && classes.rowSecond)}>
      <li className={cx(classes.col, isSecondToken && classes.colLeftOffset)}>
        <span className={classes.colLabel}>{t(keys.asset)}</span>

        {logoSlot}
      </li>

      <li className={classes.col}>
        <span className={classes.colLabel}>{t(keys.price)}</span>

        <span className={classes.itemValue}>
          {isLoading ? <Skeleton width={60} /> : tokenPriceUsdText}
        </span>
      </li>

      <li className={classes.col}>
        <span className={classes.colLabel}>{t(keys.balance)}</span>

        <div>
          <span className={classes.itemValue}>
            {isLoading ? (
              <Skeleton width={50} />
            ) : (
              balance.decimalPlaces(DECIMAL_PLACES).toFormat()
            )}
          </span>

          {balanceUsd.isGreaterThan(ZERO) && (
            <Box
              component="span"
              sx={{
                display: 'block',
                color: 'text.secondary',
                fontSize: theme => theme.typography.pxToRem(15),
              }}
            >
              {isLoading ? <Skeleton width={40} /> : balanceUsdText}
            </Box>
          )}
        </div>
      </li>

      <li className={classes.col}>
        <span className={classes.colLabel}>{t(keys.apr)}</span>

        <span className={classes.itemValue}>
          {isLoading ? <Skeleton width={40} /> : aprText}

          {aprTooltipSlot}
        </span>
      </li>
    </ul>
  );
}
