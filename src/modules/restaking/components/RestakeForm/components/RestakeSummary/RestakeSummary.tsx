import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Box, Skeleton, Switch } from '@mui/material';
import { skipToken } from '@reduxjs/toolkit/dist/query';
import BigNumber from 'bignumber.js';

import { OBaseToken } from 'modules/api';
import { useGetContractMethodFeeQuery } from 'modules/common/actions/getContractMethodFee';
import { useGetErc20SymbolQuery } from 'modules/common/actions/getErc20Symbol';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import {
  ACTION_CACHE_TIME,
  ACTION_CACHE_TIME_LONG,
  DECIMAL_PLACES,
  DECIMAL_PLACES_LONG,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { useTranslation } from 'modules/i18n';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';
import { useIsExternalProvider } from 'modules/restaking/hooks/useIsExternalProvider';
import { useRestakeRatio } from 'modules/restaking/hooks/useRestakeRatio';
import { useRestakeTotalAmount } from 'modules/restaking/hooks/useRestakeTotalAmount';

import { useSmartRouting } from '../../hooks/useSmartRouting';
import { RestakeFormValues } from '../../types';
import { RestakeSmartRoutingPopover } from '../RestakeSmartRoutingPopover/RestakeSmartRoutingPopover';
import { translation } from './translation';
import { useRestakeSummaryStyles } from './useRestakeSummaryStyles';

export function RestakeSummary(): JSX.Element {
  const { classes, cx } = useRestakeSummaryStyles();
  const { t, keys } = useTranslation(translation);

  const { watch, getValues } = useFormContext<RestakeFormValues>();
  const formValues = getValues();

  const [tokenAddress, inceptionToken] = watch([
    'tokenAddress',
    'inceptionToken',
    'slippage',
  ]);

  const isExternalProvider = useIsExternalProvider({
    tokenAddress,
    inceptionToken,
  });

  const { ensoQuote } = useEnsoQuote(formValues);

  const { data: ensoNetworkFee = ZERO, isFetching: isEnsoNetworkFeeLoading } =
    useGetContractMethodFeeQuery(
      ensoQuote ? Number(ensoQuote.transactionRequest.gasLimit) : skipToken,
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      },
    );

  const { data: targetSymbol, isLoading: isSymbolLoading } =
    useGetErc20SymbolQuery(
      { tokenAddress, chainId: ETH_NETWORK_BY_ENV },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
      },
    );

  const {
    totalAmount,
    bonusAmount,
    isLoading: isTotalAmountLoading,
  } = useRestakeTotalAmount(formValues);

  const ratioParams = useMemo(() => {
    const { amount } = formValues;
    const handledAmount = new BigNumber(amount);

    if (handledAmount.isZero() || handledAmount.isNaN()) {
      return { ...formValues, amount: '1' };
    }

    return formValues;
  }, [formValues]);

  const { ratio, isLoading: isRatioLoading } = useRestakeRatio(ratioParams);

  const ratioText = t(keys.ratio, {
    token: targetSymbol,
    inceptionToken,
    amount: ratio.decimalPlaces(8).toFormat(),
  });

  const totalReceiveText = t('unit.token-value', {
    token: inceptionToken,
    value: totalAmount
      .plus(bonusAmount)
      .decimalPlaces(DECIMAL_PLACES)
      .toFormat(),
  });

  const networkFeeText = t('unit.~token-value', {
    value: ensoQuote
      ? ensoNetworkFee.decimalPlaces(DECIMAL_PLACES_LONG).toFormat()
      : ZERO.toFormat(),
    token: OBaseToken.ETH,
  });

  // eslint-disable-next-line @typescript-eslint/unbound-method
  const { toggle: toggleSmartRouting, isActive: isSmartRoutingActive } =
    useSmartRouting();

  return (
    <div className={classes.root}>
      <div className={classes.item}>
        <div>{t(keys.exchangeRate)}</div>

        <div>
          {isRatioLoading || isSymbolLoading ? (
            <Skeleton width={120} />
          ) : (
            ratioText
          )}
        </div>
      </div>

      <div className={classes.item}>
        <Box alignItems="center" display="flex" gap={0.5}>
          <span>{t(keys.txFee)}</span>

          <InfoIconWithTooltip>{t(keys.txFeeTooltip)}</InfoIconWithTooltip>
        </Box>

        <div>{t(keys.free)}</div>
      </div>

      {isExternalProvider && (
        <>
          <div className={classes.item}>
            <Box alignItems="center" display="flex" gap={0.5}>
              <span>{t(keys.networkCost)}</span>

              <InfoIconWithTooltip>
                {t(keys.networkCostTooltip)}
              </InfoIconWithTooltip>
            </Box>

            <div>
              {isEnsoNetworkFeeLoading ? (
                <Skeleton width={70} />
              ) : (
                networkFeeText
              )}
            </div>
          </div>

          <div className={classes.item}>
            <Box alignItems="center" display="flex" gap={0.5}>
              <span>{t(keys.smartRouting)}</span>

              <RestakeSmartRoutingPopover />
            </Box>

            <div>
              <Switch
                checked={isSmartRoutingActive}
                size="small"
                onChange={toggleSmartRouting}
              />
            </div>
          </div>
        </>
      )}

      <div className={cx(classes.item, classes.large)}>
        <div>{t(keys.totalReceive)}</div>

        <div className={classes.totalReceiveValue}>
          {isTotalAmountLoading ? <Skeleton width={120} /> : totalReceiveText}
        </div>
      </div>
    </div>
  );
}
