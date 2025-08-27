import { forwardRef, ReactNode } from 'react';
import {
  Box,
  ButtonBase,
  Divider,
  Skeleton,
  SxProps,
  Typography,
} from '@mui/material';
import BigNumber from 'bignumber.js';

import { DECIMAL_PLACES } from 'modules/common/const';
import { getUniqueId } from 'modules/common/utils/getUniqueId';
import { useTranslation } from 'modules/i18n';

import { IInputNumberProps, InputNumber } from '../InputNumber';
import { ValidationText } from '../ValidationText';
import { translation } from './translation';
import { useAmountInputStyles } from './useAmountInputStyles';

const defaultInputId = `amount-input-${getUniqueId()}`;

type InputProps = Pick<
  IInputNumberProps,
  'onChange' | 'onBlur' | 'value' | 'name' | 'isIntegerOnly' | 'maxDecimalsLen'
>;

interface IAmountInputProps extends InputProps {
  balance?: BigNumber;
  validationText?: string;
  helpText?: string;
  id?: string;
  sx?: SxProps;
  token?: string;
  isDisabled?: boolean;
  isBalanceLoading?: boolean;
  onMaxClick?: VoidFunction;
  afterSlot?: ReactNode;
}
export const AmountInput = forwardRef<HTMLInputElement, IAmountInputProps>(
  (
    {
      balance,
      validationText,
      helpText,
      id = defaultInputId,
      sx,
      token,
      isDisabled,
      isBalanceLoading,
      onMaxClick,
      afterSlot,
      ...inputProps
    },
    ref,
  ) => {
    const { classes, cx } = useAmountInputStyles();
    const { t, keys } = useTranslation(translation);

    const withLabelBox = !!token;
    const withBalance = !!balance;

    const balanceText = t(keys.balance, {
      value: t('unit.token-value', {
        token,
        value: balance?.decimalPlaces(DECIMAL_PLACES).toFormat(),
      }),
    });

    return (
      <Box className={classes.root} sx={sx}>
        {withLabelBox && (
          <div className={classes.labelBox}>
            <label className={classes.label} htmlFor={id}>
              {t(keys.amount)}
            </label>

            {withBalance && (
              <div className={classes.balance} title={balance.toFormat()}>
                {isBalanceLoading ? (
                  <Skeleton
                    className={classes.balanceSkeleton}
                    variant="text"
                    width={80}
                  />
                ) : (
                  balanceText
                )}
              </div>
            )}
          </div>
        )}

        <Box display="flex" flexDirection="column" gap={1.5}>
          <div className={classes.inputBox}>
            <InputNumber
              ref={ref}
              fullWidth
              className={cx(classes.input, {
                [classes.inputError]: !!validationText,
              })}
              disabled={isDisabled}
              id={id}
              placeholder="0"
              {...inputProps}
            />

            <div className={classes.afterBox}>
              <ButtonBase
                className={classes.maxButton}
                disabled={isDisabled}
                onClick={onMaxClick}
              >
                {t(keys.max)}
              </ButtonBase>

              {afterSlot && (
                <>
                  <Divider flexItem orientation="vertical" />

                  {afterSlot}
                </>
              )}
            </div>
          </div>

          {validationText && <ValidationText>{validationText}</ValidationText>}

          {helpText && (
            <Typography color="grey.700" fontSize={14}>
              {helpText}
            </Typography>
          )}
        </Box>
      </Box>
    );
  },
);

AmountInput.displayName = 'AmountInput';
