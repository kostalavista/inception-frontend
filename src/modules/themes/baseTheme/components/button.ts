import { alpha, Components, Theme } from '@mui/material';

export const getMuiButton = (theme: Theme): Components['MuiButton'] => ({
  defaultProps: {
    disableRipple: true,
    disableElevation: true,
  },

  styleOverrides: {
    root: {
      borderRadius: 16,
      textTransform: 'none',

      '&.Mui-disabled, &:disabled': {
        backgroundColor: theme.palette.grey[100],
        color: alpha(theme.palette.primary.main, 0.5),
      },
    },
    endIcon: {
      marginLeft: theme.spacing(0.5),
      marginRight: theme.spacing(-0.75),
    },
  },

  variants: [
    {
      props: { size: 'small' },
      style: {
        borderRadius: 8,
        minHeight: 24,
        fontSize: theme.typography.pxToRem(12),
      },
    },
    {
      props: { size: 'medium' },
      style: {
        padding: theme.spacing(1, 3),
        minHeight: 52,
      },
    },
    {
      props: { size: 'large' },
      style: {
        padding: theme.spacing(1, 2),
        fontSize: theme.typography.pxToRem(16),
        minHeight: 40,
      },
    },
    {
      props: { color: 'primary', variant: 'contained' },
      style: {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,

        '&:hover': {
          backgroundColor: theme.palette.primary.light,
        },
      },
    },

    {
      props: { color: 'secondary' },
      style: {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,

        '&:hover': {
          backgroundColor: theme.palette.secondary.light,
        },
      },
    },
  ],
});
