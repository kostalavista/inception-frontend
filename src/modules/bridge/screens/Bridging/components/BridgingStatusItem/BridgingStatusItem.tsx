import { PropsWithChildren } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

import { ReactComponent as CheckIcon } from 'assets/icons/check-icon.svg';
import { Spinner } from 'modules/common/components/Spinner';

import { useBridgingStatusItemStyles } from './useBridgingStatusItemStyles';

interface BridgingStatusItemProps {
  label: string;
  isLoading?: boolean;
  isSuccess?: boolean;
}

export function BridgingStatusItem({
  label,
  isLoading,
  isSuccess,
  children,
}: PropsWithChildren<BridgingStatusItemProps>): JSX.Element {
  const { classes } = useBridgingStatusItemStyles();

  return (
    <Box className={classes.root}>
      <Typography className={classes.label}>{label}</Typography>

      <Box className={classes.value}>
        {children}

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
      </Box>
    </Box>
  );
}
