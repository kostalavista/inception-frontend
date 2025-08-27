import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useBridgeReceiverInfoStyles = makeStyles()(theme => ({
  input: {
    padding: 0,
    border: 0,
    outline: 0,
    fontSize: theme.typography.pxToRem(14),
    background: 'none',
    color: theme.palette.text.primary,

    '&::placeholder': {
      color: alpha(theme.palette.primary.main, 0.5),
    },
  },
  label: {
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
  },
}));
