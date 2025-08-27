import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useBridgingGroupStyles = makeStyles()(theme => ({
  root: {},

  content: {
    border: `1px solid ${theme.palette.secondary.main}`,
    padding: theme.spacing(0.5, 1),
    marginBottom: theme.spacing(2),
    borderRadius: 8,
  },

  divider: {
    margin: theme.spacing(0.5, 0),
    background: theme.palette.secondary.main,
  },

  action: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),

    '&.Mui-disabled': {
      backgroundColor: 'transparent',
      border: `1px solid ${theme.palette.primary.main}`,
    },
  },
  alert: {
    fontSize: theme.typography.pxToRem(12),
    padding: theme.spacing(1),
    borderRadius: 12,
    color: alpha(theme.palette.primary.main, 0.5),
    border: `1px solid ${theme.palette.secondary.main}`,
    marginBottom: theme.spacing(2),
    lineHeight: 1.165,
  },
}));
