import { useCallback } from 'react';
import BigNumber from 'bignumber.js';

import { t, useLocaleMemo } from 'modules/i18n';

import { ZERO } from '../const';

type ReactText = string | number;

export type TUseValidateAmount = (value?: ReactText) => string | undefined;

export interface IValidationMessage {
  noValue?: string;
  isNaN?: string;
  isZero?: string;
  isLessThanMinAmount?: string;
  isGreaterMax?: string;
  isLowBalance?: string;
  notConnected?: string;
}

interface IUseValidationAmount {
  balance?: BigNumber;
  maxAmount?: BigNumber;
  minAmount?: BigNumber;
  validationMessages?: IValidationMessage;
  isRequired?: boolean;
  isConnected?: boolean;
}

export const useValidateAmount = ({
  balance,
  maxAmount = balance,
  minAmount = ZERO,
  validationMessages,
  isRequired = true,
  isConnected,
}: IUseValidationAmount): TUseValidateAmount => {
  const validationTexts = useLocaleMemo<IValidationMessage>(
    () => ({
      notConnected: t('validation.not-connected'),
      noValue: t('validation.required'),
      isNaN: t('validation.number-only'),
      isZero: t('validation.required'),
      isLessThanMinAmount: t('validation.min', { value: minAmount.toFormat() }),
      isGreaterMax: t('validation.max', { value: maxAmount?.toFormat() }),
      isLowBalance: t('validation.low-balance'),
      ...validationMessages,
    }),
    [minAmount, maxAmount, validationMessages],
  );

  const validateNotRequired = useCallback(
    (value?: ReactText) => {
      const currentAmount = new BigNumber(value || 0);

      if (!isConnected) {
        return validationTexts.notConnected;
      }

      if (currentAmount.isNaN()) {
        return validationTexts.isNaN;
      }

      if (
        currentAmount.isGreaterThan(ZERO) &&
        currentAmount.isLessThan(minAmount)
      ) {
        return validationTexts.isLessThanMinAmount;
      }

      const withBalance = !!balance;
      const isGraterThanBalance =
        withBalance && currentAmount.isGreaterThan(balance);

      if (isGraterThanBalance) {
        return validationTexts.isLowBalance;
      }

      if (maxAmount && currentAmount.isGreaterThan(maxAmount)) {
        return validationTexts.isGreaterMax;
      }

      return undefined;
    },
    [
      balance,
      maxAmount,
      minAmount,
      isConnected,
      validationTexts.isGreaterMax,
      validationTexts.isLessThanMinAmount,
      validationTexts.isLowBalance,
      validationTexts.isNaN,
      validationTexts.notConnected,
    ],
  );

  const validate = useCallback(
    (value?: ReactText) => {
      if (!isConnected) {
        return validationTexts.notConnected;
      }

      if (!value) {
        return validationTexts.noValue;
      }

      const currentAmount = new BigNumber(value);

      if (currentAmount.isZero()) {
        return validationTexts.isZero;
      }

      if (currentAmount.isLessThan(minAmount)) {
        return validationTexts.isLessThanMinAmount;
      }

      const withBalance = !!balance;
      const isZeroBalance = withBalance && balance?.isEqualTo(0);

      if (isZeroBalance) {
        return validationTexts.isLowBalance;
      }

      return validateNotRequired(value);
    },
    [
      isConnected,
      balance,
      minAmount,
      validateNotRequired,
      validationTexts.isLessThanMinAmount,
      validationTexts.isLowBalance,
      validationTexts.isZero,
      validationTexts.noValue,
      validationTexts.notConnected,
    ],
  );

  return isRequired ? validate : validateNotRequired;
};
