import { alpha, Components, Theme } from '@mui/material';

export const getMuiSlider = (theme: Theme): Components['MuiSlider'] => ({
  styleOverrides: {
    root: {
      height: 8,
    },

    track: {
      transition: 'none',
    },

    thumb: {
      width: 24,
      height: 24,
      border: `4px solid ${theme.palette.background.paper}`,
      boxShadow: `0px 6px 5px -3px ${alpha(theme.palette.common.black, 0.28)}`,
      transition: 'width 0.15s ease, height 0.15s ease, box-shadow 0.15s',

      '&:hover, &.Mui-active, &.Mui-focusVisible': {
        width: 28,
        height: 28,
        boxShadow: `0px 6px 5px -3px ${alpha(
          theme.palette.common.black,
          0.28,
        )}`,
      },
    },
  },
});
