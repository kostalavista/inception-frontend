import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

import { ReactComponent as CheckIcon } from 'assets/icons/check-icon.svg';
import { Spinner } from 'modules/common/components/Spinner';

import { useRestakingProgressItemStyles } from './useRestakingProgressStyles';

interface IProgressItemProps {
  title: string;
  titleSuccess: string;
  isLoading?: boolean;
  isSuccess?: boolean;
}

export function ProgressItem({
  title,
  titleSuccess,
  isLoading,
  isSuccess,
}: IProgressItemProps): JSX.Element {
  const { classes } = useRestakingProgressItemStyles();

  return (
    <li className={classes.root}>
      <Typography className={classes.title}>
        {isSuccess ? titleSuccess : title}
      </Typography>

      {!(isLoading || isSuccess) && (
        <CircularProgress
          size={16}
          sx={{ color: 'grey.300' }}
          value={100}
          variant="determinate"
        />
      )}

      {isLoading && !isSuccess && <Spinner size={16} />}

      {isSuccess && (
        <Box component={CheckIcon} sx={{ width: 16, height: 16 }} />
      )}
    </li>
  );
}
