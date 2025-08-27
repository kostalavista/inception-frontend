import { Typography, TypographyProps, useTheme } from '@mui/material';

import { useQuoteStyles } from './useQuoteStyles';

interface IQuoteProps extends TypographyProps {
  colorSchema?: 'error' | 'primary';
}

export function Quote({
  className,
  colorSchema = 'primary',
  ...restProps
}: IQuoteProps): JSX.Element {
  const theme = useTheme();

  const background =
    colorSchema === 'primary'
      ? theme.palette.primary.main
      : theme.palette.error.main;

  const { classes, cx } = useQuoteStyles({ background });

  return <Typography {...restProps} className={cx(classes.root, className)} />;
}
