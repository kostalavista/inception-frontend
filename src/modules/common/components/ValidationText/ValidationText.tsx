import { Box, BoxProps } from '@mui/material';

type ValidationStatus = 'error' | 'success' | 'warning';

interface IValidationTextProps extends BoxProps {
  /** The color variant of the validation text. */
  variant?: ValidationStatus;
}

export function ValidationText({
  sx,
  variant = 'error',
  ...restProps
}: IValidationTextProps): JSX.Element {
  return (
    <Box
      {...restProps}
      sx={{
        color: theme => theme.palette[variant].main,
        fontSize: theme => theme.typography.pxToRem(14),
        ...sx,
      }}
    />
  );
}
