import React from 'react';
import { Skeleton } from '@mui/material';

import { useRestakedCardStyles } from './useRestakedCardStyles';

interface IMetricsItemProps {
  title: string;
  value?: string;
  aprSlot?: React.ReactNode;
  isLoading?: boolean;
}

export function MetricsItem({
  title,
  value = '--',
  aprSlot,
  isLoading,
}: IMetricsItemProps): JSX.Element {
  const { classes } = useRestakedCardStyles();

  const skeleton = (
    <Skeleton
      component="span"
      sx={{
        width: 40,
        bgcolor: 'grey.900',
      }}
    />
  );

  return (
    <div className={classes.metric}>
      <span className={classes.metricTitle}>{title}</span>

      <span className={classes.metricValue}>
        {isLoading ? skeleton : value}
      </span>

      {aprSlot}
    </div>
  );
}
