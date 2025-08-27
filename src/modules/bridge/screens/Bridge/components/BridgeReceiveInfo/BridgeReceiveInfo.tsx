import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Skeleton, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { getBaseToken, getNativeToken } from 'modules/api';
import { TBridgeFormValues } from 'modules/bridge/types';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES_SHORT,
  ZERO,
} from 'modules/common/const';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useBridgeReceiveInfoStyles } from './useBridgeReceiveInfoStyles';

export function BridgeReceiveInfo(): JSX.Element {
  const { classes } = useBridgeReceiveInfoStyles();
  const { t, keys } = useTranslation(translation);

  const { watch } = useFormContext<TBridgeFormValues>();

  const [toChainId, token, amount] = watch(['toChainId', 'token', 'amount']);

  const tokenName = getTokenNameById(token);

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

  const isLoading = isBaseTokensPriceLoading || isTokensRatioLoading;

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
    <div>
      <div className={classes.title}>{t(keys.youReceive)}</div>

      <div className={classes.amountWrap}>
        <div className={classes.tokenWrap}>
          <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

          <Typography className={classes.tokenName}>{tokenName}</Typography>
        </div>

        <Typography className={classes.amount}>{amount || '0'}</Typography>
      </div>

      <div className={classes.description}>
        <div className={classes.networkWrap}>
          <div className={classes.on}>{t(keys.on)}</div>

          <NetworkIcon chainId={toChainId} sx={{ width: 20, height: 20 }} />

          <div>{getChainTitleById(toChainId)}</div>
        </div>

        <div className={classes.amountUsd}>
          {isLoading ? <Skeleton variant="text" width={80} /> : amountText}
        </div>
      </div>
    </div>
  );
}
