import { Box, BoxProps } from '@mui/material';

import { ReactComponent as ArrowUpIcon } from './assets/arrow-up.svg';

interface ISortIconProps extends Omit<BoxProps, 'children'> {
  isUp?: boolean;
}

export function SortIcon({
  isUp,
  sx,
  ...restProps
}: ISortIconProps): JSX.Element {
  return (
    <Box
      component={ArrowUpIcon}
      sx={{
        height: 32,
        transform: isUp ? undefined : 'rotate(180deg)',
        transition: theme =>
          theme.transitions.create('transform', {
            duration: theme.transitions.duration.short,
          }),
        ...sx,
      }}
      {...restProps}
    />
  );
}
