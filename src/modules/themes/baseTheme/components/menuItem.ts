import { checkboxClasses, Components, menuItemClasses } from '@mui/material';

import { ThemeComponent } from 'modules/themes/types';

export const getMuiMenuItem: ThemeComponent<
  Components['MuiMenuItem']
> = theme => ({
  styleOverrides: {
    root: {
      padding: theme.spacing(1, 1.5),
      margin: theme.spacing(0.5, 0),
      backgroundColor: theme.palette.background.paper,

      [theme.breakpoints.up('xs')]: {
        minHeight: 40,
      },

      '&:active': {
        transform: 'none',
      },

      '&&': {
        '&:hover': {
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,

          [`.${checkboxClasses.root}`]: {
            color: theme.palette.primary.main,
          },
        },
      },

      [`&.${menuItemClasses.selected}`]: {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,
      },
    },
  },
});
