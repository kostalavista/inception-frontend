import { Typography, TypographyProps } from '@mui/material';

export function CardDescription({
  sx,
  ...restProps
}: TypographyProps): JSX.Element {
  return (
    <Typography
      {...restProps}
      sx={{
        color: theme => theme.palette.grey[700],
        fontSize: theme => theme.typography.pxToRem(15),
        ...sx,
      }}
    />
  );
}
