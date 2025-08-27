import { ChangeEvent, forwardRef } from 'react';
import { Box, SxProps } from '@mui/material';

import {
  IInputBaseProps,
  InputBase,
} from 'modules/common/components/InputBase';
import { ValidationText } from 'modules/common/components/ValidationText';
import { getUniqueId } from 'modules/common/utils/getUniqueId';
import { useTranslation } from 'modules/i18n';

import { transaction } from './translation';
import { useTxInputStyles } from './useTxInputStyles';

const defaultInputId = `tx-input-${getUniqueId()}`;

interface ITxInputProps extends Omit<IInputBaseProps, 'onChange'> {
  validationText?: string;
  id?: string;
  sx?: SxProps;
  onChange?: (value: string) => void;
}

export const TxInput = forwardRef<HTMLInputElement, ITxInputProps>(
  (
    { sx, validationText, id = defaultInputId, onChange, ...inputProps },
    ref,
  ) => {
    const { classes, cx } = useTxInputStyles();
    const { t, keys } = useTranslation(transaction);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value);
    };

    return (
      <Box sx={sx}>
        <label className={classes.label} htmlFor={id}>
          {t(keys.label)}
        </label>

        <Box display="flex" flexDirection="column" gap={1.5}>
          <InputBase
            ref={ref}
            {...inputProps}
            fullWidth
            className={cx(classes.input, validationText && classes.inputError)}
            id={id}
            placeholder={t(keys.placeholder)}
            onChange={handleChange}
          />

          {validationText && <ValidationText>{validationText}</ValidationText>}
        </Box>
      </Box>
    );
  },
);

TxInput.displayName = 'TxInput';
