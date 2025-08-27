import { Controller, useFormContext } from 'react-hook-form';
import { Box, RadioGroup, Typography } from '@mui/material';

import { ReactComponent as FlashIcon } from 'assets/icons/flash.svg';
import { getNativeToken, OInceptionToken, OWithdrawMethod } from 'modules/api';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES,
  HUNDRED_PERCENT,
  TOTAL_ETH_UNSTAKING_PERIOD,
  TOTAL_UNSTAKING_PERIOD,
  ZERO,
} from 'modules/common/const';
import { useTranslation } from 'modules/i18n';
import { useGetFlashCapacityQuery } from 'modules/unstaking/actions/getFlashCapacity';
import {
  DEFAULT_COMMISSION_RANGE,
  useGetFlashUnstakeCommissionRangeQuery,
} from 'modules/unstaking/actions/getFlashUnstakeCommissionRange';
import { useUnstakeMutation } from 'modules/unstaking/actions/unstake';
import { UNSTAKE_CACHE_KEY } from 'modules/unstaking/const';

import { IUnstakingFormData } from '../../types';
import { translation } from './translation';
import { UnstakingMethodItem } from './UnstakingMethodItem';
import { UnstakingMethodListItem } from './UnstakingMethodListItem';
import { useUnstakingMethodStyles } from './useUnstakingMethodStyles';

export function UnstakingMethod(): JSX.Element {
  const { control, watch } = useFormContext<IUnstakingFormData>();

  const [token, fromChainId] = watch(['token', 'fromChainId']);

  const { classes, cx } = useUnstakingMethodStyles();
  const { t, keys } = useTranslation(translation);

  const [, { isLoading: isUnstakeLoading }] = useUnstakeMutation({
    fixedCacheKey: UNSTAKE_CACHE_KEY,
  });

  const {
    data: commissionRange = DEFAULT_COMMISSION_RANGE,
    isLoading: isCommissionRangeLoading,
  } = useGetFlashUnstakeCommissionRangeQuery(
    { token, chainId: fromChainId },
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    },
  );

  const { data: flashCapacity = ZERO, isLoading: isFlashCapacityLoading } =
    useGetFlashCapacityQuery(
      { token, chainId: fromChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      },
    );

  const commissionMinText = commissionRange.min
    .times(HUNDRED_PERCENT)
    .toFormat();
  const commissionMaxText = commissionRange.max
    .times(HUNDRED_PERCENT)
    .toFormat();

  const commissionRangeText = t(keys.commissionValue, {
    min: commissionMinText,
    max: commissionMaxText,
  });

  const upToDays =
    token === OInceptionToken.inETH
      ? TOTAL_ETH_UNSTAKING_PERIOD
      : TOTAL_UNSTAKING_PERIOD;

  const nativeToken = getNativeToken(token);

  return (
    <Box>
      <Controller
        control={control}
        name="method"
        render={({ field }) => (
          <RadioGroup className={classes.group} {...field}>
            <UnstakingMethodItem
              isDisabled={isUnstakeLoading}
              label={
                <div>
                  <Typography className={classes.itemTitle}>
                    <FlashIcon />

                    <span>{t(keys.flashWithdraw)}</span>

                    <InfoIconWithTooltip
                      sx={{ fontSize: theme => theme.typography.pxToRem(24) }}
                    >
                      {t(
                        keys.flashTooltip,
                        {
                          min: commissionMinText,
                          max: commissionMaxText,
                        },
                        true,
                      )}
                    </InfoIconWithTooltip>
                  </Typography>

                  <ul className={classes.list}>
                    <UnstakingMethodListItem label={t(keys.instantly)} />

                    <UnstakingMethodListItem
                      isLoading={isCommissionRangeLoading}
                      label={t(keys.commission)}
                      value={commissionRangeText}
                    />

                    <UnstakingMethodListItem
                      isLoading={isFlashCapacityLoading}
                      label={t(keys.capacityPool)}
                      value={t('unit.token-value', {
                        value: flashCapacity
                          .decimalPlaces(DECIMAL_PLACES)
                          .toFormat(),
                        token: nativeToken,
                      })}
                    />
                  </ul>
                </div>
              }
              value={OWithdrawMethod.flashWithdraw}
            />

            <UnstakingMethodItem
              isDisabled={isUnstakeLoading}
              label={
                <div>
                  <Typography className={classes.itemTitle} height={24} mb={1}>
                    <span>{t(keys.withdraw)}</span>

                    <InfoIconWithTooltip
                      sx={{ fontSize: theme => theme.typography.pxToRem(24) }}
                    >
                      {t(keys.standardTooltip)}
                    </InfoIconWithTooltip>
                  </Typography>

                  <ul className={cx(classes.list, classes.listLarge)}>
                    <UnstakingMethodListItem
                      label={t(keys.upTo, { days: upToDays })}
                    />

                    <UnstakingMethodListItem label={t(keys.noCommission)} />
                  </ul>
                </div>
              }
              value={OWithdrawMethod.withdraw}
            />
          </RadioGroup>
        )}
      />
    </Box>
  );
}
