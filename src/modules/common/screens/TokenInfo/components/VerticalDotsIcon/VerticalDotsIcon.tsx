import { Box, BoxProps } from '@mui/material';

import { useVerticalDotsIconStyles } from './useVerticalDotsIconStyles';

export function VerticalDotsIcon({
  className,
  ...restPtops
}: BoxProps): JSX.Element {
  const { classes, cx } = useVerticalDotsIconStyles();

  return (
    <Box
      component="i"
      {...restPtops}
      className={cx(classes.dotsIcon, className)}
    >
      <i />
    </Box>
  );
}
