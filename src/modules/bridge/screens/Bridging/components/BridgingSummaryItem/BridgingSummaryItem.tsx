import { PropsWithChildren } from 'react';
import { Box, Typography } from '@mui/material';

import { useBridgingSummaryItemStyles } from './useBridgingSummaryItemStyles';

interface BridgingSummaryItemProps {
  label: string;
}

export function BridgingSummaryItem({
  label,
  children,
}: PropsWithChildren<BridgingSummaryItemProps>): JSX.Element {
  const { classes } = useBridgingSummaryItemStyles();

  return (
    <Box className={classes.root}>
      <Typography className={classes.label}>{label}</Typography>

      <Box className={classes.value}>{children}</Box>
    </Box>
  );
}
