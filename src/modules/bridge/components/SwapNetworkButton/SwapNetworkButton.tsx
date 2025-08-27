import { Box, IconButton } from '@mui/material';

import { ReactComponent as SwapIcon } from './assets/swap.svg';
import { useSwapNetworkButtonStyles } from './useSwapNetworkButtonStyles';

interface ISwapNetworkButtonProps {
  onClick(): void;
}

export function SwapNetworkButton({
  onClick,
}: ISwapNetworkButtonProps): JSX.Element {
  const { classes } = useSwapNetworkButtonStyles();

  return (
    <IconButton disableRipple className={classes.root} onClick={onClick}>
      <Box component={SwapIcon} />
    </IconButton>
  );
}
