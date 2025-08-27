import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Skeleton, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken } from 'modules/api';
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
import { TokenIcon } from 'modules/common/components/TokenIcon';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES,
  DECIMAL_PLACES_LONG,
  DECIMAL_PLACES_SHORT,
  ZERO,
} from 'modules/common/const';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { IUnstakingFormData } from '../../types';
import { translation } from './translation';
import { useReceiveInfoStyles } from './useReceiveInfoStyles';

interface IReceiveInfoProps {
  amount: BigNumber;
}

export function ReceiveInfo({ amount }: IReceiveInfoProps): JSX.Element {
  const { classes } = useReceiveInfoStyles();
  const { t, keys } = useTranslation(translation);

  const { isConnected } = useProviderConnect();

  const { watch } = useFormContext<IUnstakingFormData>();

  const [token, fromChainId] = watch(['token', 'fromChainId']);

  const nativeToken = getNativeToken(token);
  const tokenName = getTokenNameById(nativeToken);

  const { data: balance = ZERO, isFetching: isBalanceLoading } =
    useGetTokenBalanceQuery(
      { token: nativeToken, chainId: fromChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !isConnected,
      },
    );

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
      token: tokenName,
      value: balance?.decimalPlaces(DECIMAL_PLACES_LONG).toFormat(),
    }),
  });

  const balanceTitle = t('unit.token-value', {
    token: nativeToken,
    value: balance?.toFormat(),
  });

  const isLoading =
    isBalanceLoading || isBaseTokensPriceLoading || isTokensRatioLoading;

  const amountUsd = useMemo(() => {
    if (isBaseTokensPriceLoading || isTokensRatioLoading || !amount)
      return ZERO;

    const nativeToken = getNativeToken(token);
    const baseToken = getBaseToken(token);

    return new BigNumber(amount)
      .dividedBy(ratio[nativeToken])
      .multipliedBy(baseTokenPrice[baseToken]);
  }, [
    isBaseTokensPriceLoading,
    isTokensRatioLoading,
    amount,
    token,
    ratio,
    baseTokenPrice,
  ]);

  const amountTextUsd = t('unit.usd-value', {
    value: amountUsd?.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
  });

  return (
    <div className={classes.root}>
      <div className={classes.title}>{t(keys.youReceive)}</div>

      <div className={classes.inputWrap}>
        <div className={classes.asset}>
          <TokenIcon sx={{ fontSize: 24 }} token={nativeToken} />

          <Typography className={classes.tokenName}>{tokenName}</Typography>
        </div>

        <Typography className={classes.amount}>
          {amount.decimalPlaces(DECIMAL_PLACES).toFormat()}
        </Typography>
      </div>

      {!!balance && (
        <div className={classes.balanceWrap}>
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

          <div className={classes.balanceText}>{amountTextUsd}</div>
        </div>
      )}
    </div>
  );
}
