import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useFinishBridgeModalStyles = makeStyles()(theme => ({
  paper: {
    maxWidth: 570,
    borderRadius: 24,
  },
  content: {
    padding: theme.spacing(3.375, 3),
  },
  title: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(36),
    lineHeight: '42px',
    letterSpacing: '-0.01em',
    textAlign: 'center',
    marginBottom: theme.spacing(3),

    [theme.breakpoints.down('md')]: {
      marginBottom: theme.spacing(2),
    },
  },
  divider: {
    marginBottom: theme.spacing(3),
    background: theme.palette.grey[500],

    [theme.breakpoints.down('md')]: {
      marginBottom: theme.spacing(2),
    },
  },
  inputWrap: {
    background: theme.palette.customGrey[300],
    borderRadius: 24,
    padding: theme.spacing(2, 3),
    marginBottom: theme.spacing(3),

    [theme.breakpoints.down('md')]: {
      padding: theme.spacing(1, 2),
      marginBottom: theme.spacing(2),
    },
  },
  label: {
    display: 'inline-block',
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
    marginBottom: theme.spacing(1.5),
  },
  notification: {
    fontSize: theme.typography.pxToRem(12),
    padding: theme.spacing(1),
    borderRadius: 12,
    color: alpha(theme.palette.primary.main, 0.5),
    border: `1px solid ${theme.palette.secondary.main}`,
    marginTop: theme.spacing(1.25),
    lineHeight: '14px',
  },
}));
