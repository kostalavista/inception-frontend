import { Box, BoxProps } from '@mui/material';

export function TabsList({ ...restProps }: BoxProps): JSX.Element {
  return (
    <Box
      {...restProps}
      component="nav"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        pb: { xs: 2, md: 0 },
        minHeight: { md: 58 },
        borderBottom: theme => `1px solid ${theme.palette.divider}`,
      }}
    />
  );
}
