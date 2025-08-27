import { Components } from '@mui/material';

export const getMuiBackdrop = (): Components['MuiBackdrop'] => ({
  styleOverrides: {
    root: {
      '&&': {
        backgroundColor: 'rgba(103, 105, 133, 0.66)',
      },
    },
    invisible: {
      '&&': {
        backgroundColor: 'transparent',
      },
    },
  },
});
