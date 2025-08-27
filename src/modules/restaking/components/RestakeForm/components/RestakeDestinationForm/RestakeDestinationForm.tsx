import { useEffect, useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Box, Skeleton, Typography } from '@mui/material';

import { ReactComponent as LightningIcon } from 'assets/icons/lightning.svg';
import { getBaseToken, getNativeToken, OInceptionToken } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import { useGetTokenBalanceQuery } from 'modules/common/actions/getTokenBalance';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import {
  SelectNetworkWithSearch,
  SelectTokenWithSearch,
} from 'modules/common/components/SelectWithSearch';
import {
  ACTION_CACHE_TIME,
  ACTION_CACHE_TIME_LONG,
  DECIMAL_PLACES_LONG,
  DECIMAL_PLACES_SHORT,
  ZERO,
} from 'modules/common/const';
import { getRestakingTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { useTranslation } from 'modules/i18n';
import { useRestakeTokens } from 'modules/restaking/hooks/useRestakeTokens';
import { useRestakeTotalAmount } from 'modules/restaking/hooks/useRestakeTotalAmount';

import { RestakeFormValues } from '../../types';
import { translation } from './translation';
import { useRestakeDestinationFormStyles } from './useRestakeDestinationFormStyles';

const tokens = Object.values(OInceptionToken);

export function RestakeDestinationForm(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useRestakeDestinationFormStyles();

  const { isConnected } = useProviderConnect();
  const { control, setValue, getValues, watch } =
    useFormContext<RestakeFormValues>();

  const [inceptionToken, toChainId] = watch(['inceptionToken', 'toChainId']);

  const nativeToken = getNativeToken(inceptionToken);
  const baseToken = getBaseToken(inceptionToken);

  const restakeTokens = useRestakeTokens();

  const { data: balance = ZERO, isFetching: isBalanceLoading } =
    useGetTokenBalanceQuery(
      { token: inceptionToken, chainId: toChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !isConnected,
      },
    );

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokenPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const availableChains = getRestakingTokenNetworks(inceptionToken);

  const {
    totalAmount,
    bonusAmount,
    bonusAmountPrc,
    isLoading: isTotalAmountLoading,
  } = useRestakeTotalAmount(getValues());

  const balanceText = t(keys.balance, {
    value: t('unit.token-value', {
      token: inceptionToken,
      value: balance?.decimalPlaces(DECIMAL_PLACES_LONG).toFormat(),
    }),
  });

  const { data: ratio = TOKENS_RATIO_EMPTY_RESULT, isLoading: isRatioLoading } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const isAmountUSDLoading =
    isBaseTokenPriceLoading || isRatioLoading || isTotalAmountLoading;

  const amountUSD = () => {
    if (isAmountUSDLoading) {
      return t('unit.usd-value', {
        value: ZERO.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
      });
    }

    return t('unit.usd-value', {
      value: totalAmount
        .dividedBy(ratio[nativeToken])
        .dividedBy(ratio[inceptionToken])
        .multipliedBy(baseTokenPrice[baseToken])
        .decimalPlaces(DECIMAL_PLACES_SHORT)
        .toFormat(),
    });
  };

  const bonusText = t(keys.bonusValue, {
    value: bonusAmount.decimalPlaces(DECIMAL_PLACES_LONG).toFormat(),
    token: inceptionToken,
    percent: bonusAmountPrc.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
  });

  const tokenList = useMemo(() => {
    return tokens.filter(
      token =>
        getRestakingTokenNetworks(token).includes(toChainId) &&
        restakeTokens.includes(getNativeToken(token)),
    );
  }, [restakeTokens, toChainId]);

  useEffect(() => {
    if (tokenList.includes(inceptionToken)) return;

    setValue('inceptionToken', tokenList[0]);
  }, [tokenList, inceptionToken, setValue]);

  return (
    <div className={classes.root}>
      <div className={classes.title}>{t(keys.youReceive)}</div>

      <Box
        display="grid"
        gap={2}
        sx={{
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          mb: 1,
        }}
      >
        <Controller
          control={control}
          name="inceptionToken"
          render={({ field }) => (
            <SelectTokenWithSearch items={tokenList} {...field} />
          )}
        />

        <Controller
          control={control}
          name="toChainId"
          render={({ field }) => (
            <SelectNetworkWithSearch
              disabled
              items={availableChains}
              {...field}
            />
          )}
        />
      </Box>

      <div className={classes.amountWrap}>
        <Typography
          fontSize={20}
          maxWidth="100%"
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
        >
          {totalAmount.decimalPlaces(DECIMAL_PLACES_LONG).toFormat()}
        </Typography>

        {!bonusAmount.isZero() && (
          <div className={classes.bonusBox}>
            <span>{bonusText}</span>

            <LightningIcon />

            <Typography fontSize={10} fontWeight={600}>
              {t(keys.stakingBonus)}
            </Typography>

            <InfoIconWithTooltip sx={{ margin: 0, padding: 0, fontSize: 12 }}>
              {t(keys.bonusTooltip)}
            </InfoIconWithTooltip>
          </div>
        )}
      </div>

      <div className={classes.balanceWrap}>
        <div className={classes.amountUsdValue}>
          {isAmountUSDLoading ? (
            <Skeleton variant="text" width={50} />
          ) : (
            amountUSD()
          )}
        </div>

        {isConnected && (
          <div>
            {isBalanceLoading ? (
              <Skeleton variant="text" width={80} />
            ) : (
              balanceText
            )}
          </div>
        )}
      </div>
    </div>
  );
}
