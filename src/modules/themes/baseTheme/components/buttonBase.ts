import { Components } from '@mui/material';

export const getMuiButtonBase = (): Components['MuiButtonBase'] => ({
  defaultProps: {
    disableRipple: true,
  },
  styleOverrides: {
    root: {
      '&:active': {
        transform: 'translateY(1px)',
      },

      '&$disabled': {
        '&:active': {
          transform: 'none',
        },
      },
    },
  },
});
