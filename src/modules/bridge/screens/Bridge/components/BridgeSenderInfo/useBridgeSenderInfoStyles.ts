import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useBridgeSenderInfoStyles = makeStyles()(theme => ({
  label: {
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
  },
  address: {
    fontSize: theme.typography.pxToRem(14),
  },
  addressPlaceholder: {
    color: alpha(theme.palette.primary.main, 0.5),
  },
  hint: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(12),
  },
}));
