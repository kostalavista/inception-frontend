import React from 'react';
import { Box, BoxProps } from '@mui/material';

import { useAssetHistoryStyles } from './useAssetHistoryStyles';

interface IAssetHistoryCellProps extends Pick<BoxProps, 'children' | 'sx'> {
  label: string;
}

export function AssetHistoryCell({
  label,
  sx,
  children,
}: IAssetHistoryCellProps): JSX.Element {
  const { classes } = useAssetHistoryStyles();

  return (
    <Box className={classes.bodyCell} component="td" sx={sx}>
      <span className={classes.cellLabel}>{label}</span>

      {children}
    </Box>
  );
}
