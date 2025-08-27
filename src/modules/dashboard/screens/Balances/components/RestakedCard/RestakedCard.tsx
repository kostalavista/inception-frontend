import React from 'react';
import { Box, BoxProps } from '@mui/material';

import { useProviderConnect } from 'modules/auth';
import { APRTooltip } from 'modules/common/components/APRTooltip';
import {
  DECIMAL_PLACES_SHORT,
  DECIMAL_PLACES_USD,
  HUNDRED_PERCENT,
} from 'modules/common/const';
import { useAvarageUserApr } from 'modules/common/hooks/useAvarageUserApr';
import { useLiquidTokenBalances } from 'modules/common/hooks/useLiquidTokenBalances';
import { useBalanceUsd } from 'modules/dashboard/hooks/useBalanceUsd';
import { useTranslation } from 'modules/i18n';

import { Balance } from '../Balance';
import { Card } from '../Card';
import { RestakedRatio } from '../RestakedRatio';
import { MetricsItem } from './MetricsItem';
import { RestakableTokens } from './RestakableTokens';
import { translation } from './translation';
import { useRestakedCardStyles } from './useRestakedCardStyles';

export function RestakedCard({ sx }: Pick<BoxProps, 'sx'>): JSX.Element {
  const { isConnected } = useProviderConnect();
  const { classes } = useRestakedCardStyles();
  const { keys, t } = useTranslation(translation);

  const { isLoading: isBalancesLoading, ...tokensBalance } =
    useLiquidTokenBalances();

  const {
    lstBalanceUsd,
    lrtBalanceUsd,
    isLoading: isBalanceUsdLoading,
  } = useBalanceUsd();

  const { avgApr, isLoading: isAprLoading } = useAvarageUserApr();

  const annualYieldUsd = lrtBalanceUsd
    .dividedBy(HUNDRED_PERCENT)
    .multipliedBy(avgApr);

  const annualYieldText = isConnected
    ? t('unit.usd-value', {
        value: annualYieldUsd.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
      })
    : undefined;

  const aprText = isConnected
    ? t('unit.percentage-value', {
        value: avgApr.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
      })
    : undefined;

  const walletBalanceText = isConnected
    ? t('unit.usd-value', {
        value: lstBalanceUsd.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
      })
    : undefined;

  const restakedBalanceText = isConnected
    ? t('unit.usd-value', {
        value: lrtBalanceUsd.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
      })
    : undefined;

  return (
    <Card className={classes.root} sx={sx}>
      <div className={classes.restakedBalance}>
        <Balance
          isLight
          isLoading={isBalanceUsdLoading}
          title={t(keys.restakedAmount)}
          value={restakedBalanceText}
        />

        <Box sx={{ display: 'grid', gap: 1, mt: 2 }}>
          <MetricsItem
            isLoading={isBalanceUsdLoading || isAprLoading}
            title={t(keys.annualYield)}
            value={annualYieldText}
          />

          <MetricsItem
            aprSlot={<APRTooltip />}
            isLoading={isAprLoading}
            title={t(keys.myApr)}
            value={aprText}
          />
        </Box>
      </div>

      <div className={classes.walletBalance}>
        <Balance
          isLight
          isLoading={isBalanceUsdLoading}
          title={t(keys.myBalance)}
          titleTooltip={t(keys.balanceTooltip)}
          value={walletBalanceText}
        />

        <RestakableTokens
          balances={tokensBalance}
          isLoading={isBalancesLoading}
          mt={4}
        />
      </div>

      <div />

      <RestakedRatio className={classes.ratio} />
    </Card>
  );
}
