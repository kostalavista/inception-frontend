import { useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { ButtonBase, Skeleton } from '@mui/material';
import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken } from 'modules/api';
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
import { ValidationText } from 'modules/common/components/ValidationText';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES_LONG,
  DECIMAL_PLACES_SHORT,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { useValidateAmount } from 'modules/common/hooks/useValidateAmount';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { getUniqueId } from 'modules/common/utils/getUniqueId';
import { useTranslation } from 'modules/i18n';
import { MIN_UNSATKING_AMOUNT } from 'modules/unstaking/const';

import { getBridgeTokenNetworks } from '../../../../../common/utils/getTokenNetworks';
import { TBridgeFormValues } from '../../../../types';
import { BridgeTokenSelect } from '../BridgeTokenSelect';
import { translation } from './translation';
import { useBridgeInputStyles } from './useBridgeInputStyles';

const defaultInputId = `amount-input-${getUniqueId()}`;

interface IBridgeInputProps {
  fromChainId: EEthereumNetworkId;
}

export function BridgeInput({ fromChainId }: IBridgeInputProps): JSX.Element {
  const { classes } = useBridgeInputStyles();
  const { t, keys } = useTranslation(translation);

  const {
    control,
    watch,
    formState: { errors },
    setValue,
  } = useFormContext<TBridgeFormValues>();

  const { isConnected } = useProviderConnect();

  const [token, amount] = watch(['token', 'amount']);

  const tokenName = getTokenNameById(token);
  const nativeToken = getNativeToken(token);

  const validationText = errors?.amount?.message;

  const availableChains = getBridgeTokenNetworks(token);

  const { data: balance = ZERO, isFetching: isBalanceLoading } =
    useGetTokenBalanceQuery(
      { token, chainId: fromChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip:
          !availableTokens[nativeToken] ||
          !isConnected ||
          !availableChains.includes(fromChainId),
      },
    );

  const { data: minAmount = MIN_UNSATKING_AMOUNT } = useGetMinVaultAmountQuery(
    { token, chainId: ETH_NETWORK_BY_ENV },
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: !availableTokens[nativeToken],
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
    <Controller
      control={control}
      name="amount"
      render={({ field }) => (
        <div>
          <div className={classes.title}>{t(keys.youBridge)}</div>

          <div className={classes.inputGroup}>
            <div className={classes.asset}>
              <BridgeTokenSelect />
            </div>

            <div className={classes.inputWrap}>
              <InputNumber
                {...field}
                fullWidth
                className={classes.input}
                id={defaultInputId}
                placeholder="0"
              />

              <ButtonBase
                className={classes.maxButton}
                onClick={handleMaxAmountClick}
              >
                {t(keys.max)}
              </ButtonBase>
            </div>
          </div>

          {!!balance && (
            <div className={classes.balanceWrap}>
              <div className={classes.balance} title={balanceTitle}>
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

              <div className={classes.amountText}>{amountText}</div>
            </div>
          )}

          {validationText && (
            <ValidationText
              sx={{ fontSize: theme => theme.typography.pxToRem(12) }}
            >
              {validationText}
            </ValidationText>
          )}
        </div>
      )}
      rules={{ validate }}
    />
  );
}
