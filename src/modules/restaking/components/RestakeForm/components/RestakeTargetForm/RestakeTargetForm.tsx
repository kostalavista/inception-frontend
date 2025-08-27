import { useEffect, useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Box, ButtonBase, Skeleton } from '@mui/material';
import BigNumber from 'bignumber.js';

import { getTokenAddress } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { InputNumber } from 'modules/common/components/InputNumber';
import {
  SelectNetworkWithSearch,
  SelectTokenWithSearch,
} from 'modules/common/components/SelectWithSearch';
import { ValidationText } from 'modules/common/components/ValidationText';
import {
  DECIMAL_PLACES_LONG,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { getRestakingTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';
import { useTranslation } from 'modules/i18n';
import { MIN_RESTAKING_AMOUNT } from 'modules/restaking/const';
import { useRestakeTokens } from 'modules/restaking/hooks/useRestakeTokens';

import { useRestakeAmountInput } from '../../hooks/useRestakeAmountInput';
import { RestakeFormValues } from '../../types';
import { translation } from './translation';
import { useRestakeTargetFormStyles } from './useRestakeTargetFormStyles';

export function RestakeTargetForm(): JSX.Element {
  const { classes } = useRestakeTargetFormStyles();
  const { t, keys } = useTranslation(translation);

  const { isConnected } = useProviderConnect();

  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<RestakeFormValues>();
  const {
    onMaxClick,
    validate,
    isLoading,
    balance,
    amountUSD,
    isMinAmountReached,
  } = useRestakeAmountInput();

  const [amount, token, fromChainId] = watch([
    'amount',
    'token',
    'fromChainId',
  ]);

  const amountBN = new BigNumber(amount || 0);

  const balanceText = t(keys.balance, {
    value: t('unit.token-value', {
      token,
      value: balance?.decimalPlaces(DECIMAL_PLACES_LONG).toFormat(),
    }),
  });

  const minAmountErrorText =
    amountBN.isGreaterThan(ZERO) && !isMinAmountReached
      ? t(
          keys.minRestakingError,
          {
            value: MIN_RESTAKING_AMOUNT,
          },
          true,
        )
      : '';

  const validationText = minAmountErrorText || errors.amount?.message;

  const tokenList = useRestakeTokens();

  const availableChains = useMemo(
    () =>
      isNativeTokenValid(token)
        ? getRestakingTokenNetworks(token)
        : [ETH_NETWORK_BY_ENV],
    [token],
  );

  useEffect(() => {
    if (availableChains.includes(fromChainId)) return;

    setValue('fromChainId', availableChains[0]);
  }, [availableChains, fromChainId, setValue]);

  useEffect(() => {
    const tokenAddress = getTokenAddress(fromChainId, token);

    setValue('tokenAddress', tokenAddress);
  }, [token, fromChainId, setValue]);

  useEffect(() => {
    setValue('toChainId', fromChainId);
  }, [fromChainId, setValue]);

  return (
    <div className={classes.root}>
      <div className={classes.title}>{t(keys.youRestake)}</div>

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
          name="token"
          render={({ field }) => (
            <SelectTokenWithSearch items={tokenList} {...field} />
          )}
        />

        <Controller
          control={control}
          name="fromChainId"
          render={({ field }) => (
            <SelectNetworkWithSearch
              disabled={availableChains.length <= 1}
              items={availableChains}
              {...field}
            />
          )}
        />
      </Box>

      <div className={classes.inputWrap}>
        <Controller
          control={control}
          name="amount"
          render={({ field }) => {
            return (
              <InputNumber
                {...field}
                fullWidth
                className={classes.input}
                placeholder="0"
              />
            );
          }}
          rules={{ validate }}
        />

        <ButtonBase className={classes.maxButton} onClick={onMaxClick}>
          {t(keys.max)}
        </ButtonBase>
      </div>

      <div className={classes.balanceWrap}>
        {validationText && (
          <ValidationText
            sx={{ fontSize: theme => theme.typography.pxToRem(12) }}
          >
            {validationText}
          </ValidationText>
        )}

        {!validationText && <div>{amountUSD}</div>}

        {isConnected && (
          <div>
            {isLoading ? <Skeleton variant="text" width={80} /> : balanceText}
          </div>
        )}
      </div>
    </div>
  );
}
