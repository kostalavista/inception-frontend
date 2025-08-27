import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useTxInputStyles = makeStyles()(theme => ({
  label: {
    display: 'inline-block',
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
    marginBottom: theme.spacing(1.5),
  },

  input: {
    height: 40,
    padding: theme.spacing(1, 2),
    backgroundColor: theme.palette.background.paper,
    fontSize: theme.typography.pxToRem(14),
    borderRadius: 12,
    border: `1px solid ${theme.palette.secondary.main}`,

    '&:focus, &:hover, &.Mui-focused': {
      border: `1px solid ${alpha(theme.palette.primary.main, 0.5)}`,
    },
  },

  inputError: {
    border: `1px solid ${theme.palette.error.main}`,

    '&:focus, &:hover, &.Mui-focused': {
      border: `1px solid ${theme.palette.error.main}`,
    },
  },
}));
