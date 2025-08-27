import { forwardRef, useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, ButtonBase, SelectChangeEvent, Skeleton } from '@mui/material';
import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken, TInceptionToken } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import { useGetMinVaultAmountQuery } from 'modules/common/actions/getMinVaultAmount';
import { useGetTokenBalanceQuery } from 'modules/common/actions/getTokenBalance';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import { InputNumber } from 'modules/common/components/InputNumber';
import {
  SelectNetworkWithSearch,
  SelectTokenWithSearch,
} from 'modules/common/components/SelectWithSearch';
import { ValidationText } from 'modules/common/components/ValidationText';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES_LONG,
  DECIMAL_PLACES_SHORT,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { useValidateAmount } from 'modules/common/hooks/useValidateAmount';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { getRestakingTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { getUniqueId } from 'modules/common/utils/getUniqueId';
import { useTranslation } from 'modules/i18n';
import { MIN_UNSATKING_AMOUNT } from 'modules/unstaking/const';

import { useUnstakingTokens } from '../../hooks/useUnstakingTokens';
import { IUnstakingFormData } from '../../types';
import { translation } from './translation';
import { useUnstakingTargetFormStyles } from './useUnstakingTargetFormStyles';

const defaultInputId = `amount-input-${getUniqueId()}`;

interface IUnstakingTargetFormProps {
  isDisabled: boolean;
}

export const UnstakingTargetForm = forwardRef<
  HTMLInputElement,
  IUnstakingTargetFormProps
>(({ isDisabled }, ref) => {
  const { isConnected } = useProviderConnect();
  const { classes } = useUnstakingTargetFormStyles();
  const { t, keys } = useTranslation(translation);

  const {
    control,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<IUnstakingFormData>();

  const [amount, token, fromChainId] = watch([
    'amount',
    'token',
    'fromChainId',
  ]);

  const tokenName = getTokenNameById(token);

  const validationText = errors.amount?.message;

  const tokens = useUnstakingTokens();

  const availableChains = getRestakingTokenNetworks(token);

  const { data: balance = ZERO, isFetching: isBalanceLoading } =
    useGetTokenBalanceQuery(
      { token, chainId: fromChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !isConnected,
      },
    );

  const { data: minAmount = MIN_UNSATKING_AMOUNT } = useGetMinVaultAmountQuery(
    { token, chainId: fromChainId },
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    },
  );

  const validate = useValidateAmount({
    balance,
    minAmount,
    isConnected,
  });

  const handleMaxAmountClick = () => {
    const maxAmount = balance?.toFixed() || '0';
    setValue('amount', maxAmount, { shouldValidate: true });
  };

  const handleTokenChange = (e: SelectChangeEvent<string>) => {
    const value = e.target.value as TInceptionToken;

    setValue('token', value);
    setValue('fromChainId', ETH_NETWORK_BY_ENV);
  };

  const handleNetworkChange = (e: SelectChangeEvent<EEthereumNetworkId>) => {
    const value = e.target.value as EEthereumNetworkId;

    setValue('fromChainId', value);
    setValue('method', 'flashWithdraw');
  };

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isLoading: isBaseTokensPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const {
    data: ratio = TOKENS_RATIO_EMPTY_RESULT,
    isLoading: isTokensRatioLoading,
  } = useGetTokensRatioQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const balanceText = t(keys.balance, {
    value: t('unit.token-value', {
      token,
      value: balance?.decimalPlaces(DECIMAL_PLACES_LONG).toFormat(),
    }),
  });

  const balanceTitle = t('unit.token-value', {
    token: tokenName,
    value: balance?.toFormat(),
  });

  const isLoading =
    isBalanceLoading || isBaseTokensPriceLoading || isTokensRatioLoading;

  const amountUsd = useMemo(() => {
    if (isBaseTokensPriceLoading || isTokensRatioLoading || !amount)
      return ZERO;

    const tokenToRestake = getNativeToken(token);
    const baseToken = getBaseToken(token);

    return new BigNumber(amount)
      .dividedBy(ratio[token])
      .dividedBy(ratio[tokenToRestake])
      .multipliedBy(baseTokenPrice[baseToken]);
  }, [
    isBaseTokensPriceLoading,
    isTokensRatioLoading,
    amount,
    token,
    ratio,
    baseTokenPrice,
  ]);

  const amountText = t('unit.usd-value', {
    value: amountUsd?.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
  });

  return (
    <div className={classes.root}>
      <div className={classes.title}>{t(keys.youWithdraw)}</div>

      <div className={classes.inputGroup}>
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
              <SelectTokenWithSearch
                items={tokens}
                {...field}
                onChange={handleTokenChange}
              />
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
                onChange={handleNetworkChange}
              />
            )}
          />
        </Box>

        <div className={classes.inputWrap}>
          <Controller
            control={control}
            name="amount"
            render={({ field }) => (
              <InputNumber
                {...field}
                ref={ref}
                fullWidth
                className={classes.input}
                disabled={isDisabled}
                id={defaultInputId}
                placeholder="0"
              />
            )}
            rules={{ validate }}
          />

          <ButtonBase
            className={classes.maxButton}
            disabled={isDisabled}
            onClick={handleMaxAmountClick}
          >
            {t(keys.max)}
          </ButtonBase>
        </div>
      </div>

      {!!balance && (
        <div className={classes.balanceWrap}>
          <div className={classes.balanceText}>{amountText}</div>

          <div title={balanceTitle}>
            {isLoading ? (
              <Skeleton
                className={classes.balanceSkeleton}
                variant="text"
                width={80}
              />
            ) : (
              balanceText
            )}
          </div>
        </div>
      )}

      {validationText && (
        <ValidationText
          sx={{ fontSize: theme => theme.typography.pxToRem(10) }}
        >
          {validationText}
        </ValidationText>
      )}
    </div>
  );
});

UnstakingTargetForm.displayName = 'UnstakingInput';
