import { Components } from '@mui/material';

import { ThemeComponent } from 'modules/themes/types';

export const getMuiContainer: ThemeComponent<
  Components['MuiContainer']
> = theme => ({
  defaultProps: {
    maxWidth: 'xl',
  },

  styleOverrides: {
    maxWidthXl: {
      [theme.breakpoints.up('xl')]: {
        maxWidth: 1464,
      },
    },
  },
});
