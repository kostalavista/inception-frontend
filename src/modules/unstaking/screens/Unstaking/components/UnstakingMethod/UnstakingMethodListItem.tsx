import { ReactNode } from 'react';
import { Box, Skeleton } from '@mui/material';

import { useUnstakingMethodStyles } from './useUnstakingMethodStyles';

interface IUnstakingMethodListItemProps {
  label: ReactNode;
  value?: ReactNode;
  isLoading?: boolean;
}

export function UnstakingMethodListItem({
  label,
  value,
  isLoading,
}: IUnstakingMethodListItemProps): JSX.Element {
  const { classes } = useUnstakingMethodStyles();

  return (
    <li className={classes.listItem}>
      <span>{label}</span>

      {value && (
        <Box className={classes.value}>
          {isLoading ? (
            <Skeleton sx={{ display: 'inline-block' }} width={40} />
          ) : (
            value
          )}
        </Box>
      )}
    </li>
  );
}
