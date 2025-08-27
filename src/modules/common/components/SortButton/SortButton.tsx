import { IconButton, IconButtonProps } from '@mui/material';

import { SortIcon } from '../SortIcon';
import { useSortButtonStyles } from './useSortButtonStyles';

interface ISortButtonProps extends Omit<IconButtonProps, 'children'> {
  isUp?: boolean;
}

export function SortButton({
  isUp = true,
  sx,
  ...props
}: ISortButtonProps): JSX.Element {
  const { classes, cx } = useSortButtonStyles();

  return (
    <IconButton
      {...props}
      classes={{
        root: cx(classes.root, props?.classes?.root),
      }}
      sx={{
        ...sx,
        backgroundColor: theme => theme.palette.background.paper,
        minWidth: 66,
        borderRadius: 29,
      }}
    >
      <SortIcon isUp={isUp} sx={{ color: 'text.primary' }} />
    </IconButton>
  );
}
