import { ReactNode } from 'react';
import { Skeleton, Stack } from '@mui/material';
import BigNumber from 'bignumber.js';

import {
  OWithdrawMethod,
  TInceptionToken,
  TTokenToRestake,
  TWithdrawMethod,
} from 'modules/api';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import {
  DECIMAL_PLACES,
  DECIMAL_PLACES_LONG,
  DECIMAL_PLACES_SHORT,
  ZERO,
} from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useTotalInfoStyles } from './useTotalInfoStyles';

interface IReceiveInfoProps {
  feeAmount?: BigNumber;
  receiveAmount: BigNumber;
  amountValue?: string;
  ratioSlot: ReactNode;
  isLoading: boolean;
  isFeeLoading: boolean;
  commission: BigNumber;
  nativeToken: TInceptionToken | TTokenToRestake;
  unstakingMethod: TWithdrawMethod;
}

export function TotalInfo({
  feeAmount = ZERO,
  receiveAmount,
  amountValue,
  ratioSlot,
  isLoading,
  isFeeLoading,
  commission,
  nativeToken,
  unstakingMethod,
}: IReceiveInfoProps): JSX.Element {
  const { classes, cx } = useTotalInfoStyles();
  const { t, keys } = useTranslation(translation);

  const amountBn = amountValue ? new BigNumber(amountValue) : ZERO;

  const percent = amountBn.gt(ZERO)
    ? commission.multipliedBy(100).div(amountBn)
    : ZERO;

  const txFeeSlot = t('unit.percentage-value', {
    value: percent.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
  });

  const shortAmount = feeAmount.decimalPlaces(DECIMAL_PLACES);

  const conditionalAmount = shortAmount.isZero()
    ? feeAmount.decimalPlaces(DECIMAL_PLACES_LONG)
    : shortAmount;

  const networkCostSlot = t('unit.~token-value', {
    token: t('unit.eth'),
    value: conditionalAmount.toFormat(),
  });

  const totalReceiveSlot = t('unit.token-value', {
    token: nativeToken,
    value: receiveAmount
      .minus(commission)
      .decimalPlaces(DECIMAL_PLACES)
      .toFormat(),
  });

  return (
    <div className={classes.root}>
      <div className={classes.item}>
        <div>{t(keys.exchangeRate)}</div>

        <div>{isLoading ? <Skeleton width={120} /> : ratioSlot}</div>
      </div>

      <div className={classes.item}>
        <Stack alignItems="center" direction="row" gap={0.25}>
          {t(keys.txFee)}

          <InfoIconWithTooltip>
            {unstakingMethod === OWithdrawMethod.withdraw
              ? t(keys.txFeeTooltipStandard)
              : t(keys.txFeeTooltipFlash)}
          </InfoIconWithTooltip>
        </Stack>

        <div>{isLoading ? <Skeleton width={120} /> : txFeeSlot}</div>
      </div>

      <div className={classes.item}>
        <Stack alignItems="center" direction="row" gap={0.25}>
          {t(keys.networkCosts)}

          <InfoIconWithTooltip>
            {t(keys.networkCostsTooltip)}
          </InfoIconWithTooltip>
        </Stack>

        <div>{isFeeLoading ? <Skeleton width={120} /> : networkCostSlot}</div>
      </div>

      <div className={cx(classes.item, classes.large)}>
        <div className={classes.totalTitle}>{t(keys.totalReceive)}</div>

        <div className={classes.totalText}>
          {isLoading ? <Skeleton width={120} /> : totalReceiveSlot}
        </div>
      </div>
    </div>
  );
}
