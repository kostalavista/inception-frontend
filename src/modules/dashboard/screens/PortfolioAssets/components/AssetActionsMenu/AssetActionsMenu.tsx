import { Children, MouseEvent, PropsWithChildren, useState } from 'react';
import { Box, IconButton, Popover } from '@mui/material';

import { ReactComponent as CogsIcon } from './assets/cogs.svg';

export function AssetActionsMenu({ children }: PropsWithChildren): JSX.Element {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <IconButton onClick={handleClick}>
        <Box
          color="primary.main"
          component={CogsIcon}
          fontSize={theme => theme.typography.pxToRem(24)}
        />
      </IconButton>

      <Popover
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        open={open}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        onClose={handleClose}
      >
        <Box bgcolor="grey.100" display="grid" gap={1} minWidth={260} p={2.5}>
          {Children.map(children, child => (
            <div onClickCapture={handleClose}>{child}</div>
          ))}
        </Box>
      </Popover>
    </div>
  );
}
