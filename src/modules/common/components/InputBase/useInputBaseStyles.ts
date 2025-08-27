import { makeStyles } from 'tss-react/mui';

export const useInputBaseStyles = makeStyles()(theme => ({
  root: {
    fontFamily: theme.typography.fontFamily,
    letterSpacing: '-0.01em',
    border: `2px solid ${theme.palette.primary.main}`,
    transition: 'border-color 0.2s ease-in-out',
    color: theme.palette.primary.main,

    '&:focus': {
      outline: 'none',
    },

    '&:focus, &:hover': {
      borderColor: theme.palette.primary.main,
    },

    '&:disabled': {
      borderColor: theme.palette.grey[500],
      color: theme.palette.text.secondary,
    },

    '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
      WebkitAppearance: 'none',
      margin: 0,
    },

    '&[type=number]': {
      MozAppearance: 'textfield',
    },

    '&::placeholder': {
      color: theme.palette.text.secondary,
    },
  },

  fullWidth: {
    width: '100%',
  },
}));
