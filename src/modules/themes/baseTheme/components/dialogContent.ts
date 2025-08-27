import { Components, darken } from '@mui/material';

export const getMuiDialogContent = (): Components['MuiDialogContent'] => ({
  styleOverrides: {
    root: {
      '&::-webkit-scrollbar': {
        width: 10,
      },

      '&::-webkit-scrollbar-track': {
        background: 'transparent',
      },

      '::-webkit-scrollbar-thumb': {
        background: '#EBEBEE',
        borderRadius: 12,
        transition: 'background-color 0.2s',

        '&:hover': {
          background: darken('#EBEBEE', 0.1),
        },
      },
    },
  },
});
