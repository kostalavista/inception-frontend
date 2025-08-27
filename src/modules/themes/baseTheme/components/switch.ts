import { Components, switchClasses, Theme } from '@mui/material';

export const getMuiSwitch = (theme: Theme): Components['MuiSwitch'] => ({
  styleOverrides: {
    root: {
      width: 52,
      height: 32,
      padding: 0,
      display: 'flex',

      [`&.${switchClasses.sizeSmall}`]: {
        width: 32,
        height: 18,
      },
    },
    switchBase: {
      padding: 4,

      [`.${switchClasses.sizeSmall} &&`]: {
        padding: 2,
      },

      '&:active': {
        transform: 'unset',
      },

      [`&.${switchClasses.checked}`]: {
        transform: 'translateX(20px)',

        [`.${switchClasses.sizeSmall} &&`]: {
          transform: 'translateX(14px)',
        },
      },
    },
    thumb: {
      width: 24,
      height: 24,
      borderRadius: 12,
      background: theme.palette.secondary.contrastText,

      [`.${switchClasses.sizeSmall} &&`]: {
        width: 14,
        height: 14,
        borderRadius: 7,
      },

      [`.${switchClasses.checked} &`]: {
        background: theme.palette.background.paper,
      },
    },
    track: {
      borderRadius: 100,
      opacity: 1,

      background: theme.palette.secondary.main,

      [`.${switchClasses.switchBase}.${switchClasses.checked} + &`]: {
        opacity: 1,
        background: theme.palette.primary.main,
      },
    },
  },
});
