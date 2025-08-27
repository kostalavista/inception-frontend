import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Divider, Skeleton, Typography } from '@mui/material';

import { getBaseToken, getNativeToken } from 'modules/api';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import {
  defaultLrtAPRs,
  useGetLrtAPRQuery,
} from 'modules/common/actions/getLrtAPR';
import {
  defaultLstAPRs,
  useGetLstAPRQuery,
} from 'modules/common/actions/getLstAPR';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME_LONG,
  DECIMAL_PLACES_SHORT,
  ZERO,
} from 'modules/common/const';
import { useGetTVLQuery } from 'modules/dashboard/actions/getTVL';
import { useTranslation } from 'modules/i18n';

import { RestakeFormValues } from '../../types';
import { translation } from './translation';
import { useRestakePoolInfoStyles } from './useRestakePoolInfoStyles';

export function Stats(): JSX.Element {
  const { classes } = useRestakePoolInfoStyles();
  const { t, keys } = useTranslation(translation);

  const { watch } = useFormContext<RestakeFormValues>();

  const [inceptionToken] = watch(['inceptionToken']);

  const baseToken = getBaseToken(inceptionToken);
  const nativeToken = getNativeToken(inceptionToken);

  const { data: tvlData, isLoading: isTVLLoading } = useGetTVLQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const { data: ratio = TOKENS_RATIO_EMPTY_RESULT, isLoading: isRatioLoading } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const { data: lstAprs = defaultLstAPRs, isLoading: isLstAPRLoading } =
    useGetLstAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { data: lrtAprs = defaultLrtAPRs, isLoading: isLrtAPRLoading } =
    useGetLrtAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const lstAprText = t(keys.apr, {
    value: lstAprs[nativeToken].isZero()
      ? t(keys.tbd)
      : t('unit.percentage-value', {
          value: lstAprs[nativeToken]
            .decimalPlaces(DECIMAL_PLACES_SHORT)
            .toFormat(),
        }),
  });

  const lrtAprText = useMemo(() => {
    const apr = lrtAprs[inceptionToken].minus(lstAprs[nativeToken]);

    return t(keys.apr, {
      value: apr.isLessThanOrEqualTo(ZERO)
        ? t(keys.tbd)
        : t('unit.percentage-value', {
            value: apr.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
          }),
    });
  }, [lrtAprs, lstAprs, nativeToken, inceptionToken, t, keys]);

  const tvlValue = useMemo(() => {
    if (!tvlData) return ZERO;

    return tvlData[inceptionToken]
      .div(ratio[inceptionToken])
      .div(ratio[nativeToken]);
  }, [tvlData, ratio, inceptionToken, nativeToken]);

  const tvlUsdText = t(keys.tvl, {
    value: tvlValue.isZero()
      ? t(keys.tbd)
      : new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          currencyDisplay: 'narrowSymbol',
          maximumFractionDigits: 1,
          notation: 'compact',
        }).format(tvlValue.multipliedBy(baseTokenPrice[baseToken]).toNumber()),
  });

  const tvlText = t('unit.token-value', {
    token: baseToken,
    value: tvlValue.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
  });

  return (
    <div>
      <div className={classes.title}>{t(keys.statistics)}</div>

      <div className={classes.statsBox}>
        <Typography
          fontSize={14}
          fontWeight={500}
          marginBottom={1}
          textAlign="center"
        >
          {t(keys.pool)}
        </Typography>

        <div className={classes.statsItems}>
          <div className={classes.statsItem}>
            {isTVLLoading || isRatioLoading || isBaseTokensPriceLoading ? (
              <Skeleton width={80} />
            ) : (
              <Typography className={classes.statsItemValue}>
                {tvlUsdText}
              </Typography>
            )}

            {isTVLLoading || isRatioLoading ? (
              <Skeleton width={40} />
            ) : (
              <Typography className={classes.statsItemSubtitle}>
                {tvlText}
              </Typography>
            )}
          </div>

          <Divider flexItem orientation="vertical" />

          <div className={classes.statsItem}>
            {isLstAPRLoading ? (
              <Skeleton width={80} />
            ) : (
              <Typography className={classes.statsItemValue}>
                {lstAprText}
              </Typography>
            )}

            <Typography className={classes.statsItemSubtitle}>
              {t(keys.staking)}
            </Typography>
          </div>

          <Divider flexItem orientation="vertical" />

          <div className={classes.statsItem}>
            {isLrtAPRLoading ? (
              <Skeleton width={80} />
            ) : (
              <Typography className={classes.statsItemValue}>
                {lrtAprText}
              </Typography>
            )}

            <Typography className={classes.statsItemSubtitle}>
              {t(keys.restaking)}
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
}
