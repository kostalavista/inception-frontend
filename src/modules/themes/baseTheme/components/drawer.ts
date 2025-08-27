import { Components } from '@mui/material';

import { ThemeComponent } from 'modules/themes/types';

export const getMuiDrawer: ThemeComponent<Components['MuiDrawer']> = theme => ({
  defaultProps: {
    elevation: 0,
  },

  styleOverrides: {
    paper: {
      [theme.breakpoints.up('sm')]: {
        top: 10,
        bottom: 10,
        height: 'auto',
        borderRadius: '20px 0 0 20px',
      },
    },
  },
});
