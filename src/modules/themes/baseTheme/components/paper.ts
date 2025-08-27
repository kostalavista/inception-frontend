import { Components } from '@mui/material';

export const getMuiPaper = (): Components['MuiPaper'] => ({
  defaultProps: {
    elevation: 0,
  },

  styleOverrides: {
    rounded: {
      borderRadius: 20,
    },
  },
});
