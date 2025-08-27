import { makeStyles } from 'tss-react/mui';

export const usePointsUpgradeAlertStyles = makeStyles()(theme => ({
  root: {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
    padding: theme.spacing(2),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(2.5, 4),
    },
  },
  content: {
    display: 'grid',
    gap: theme.spacing(1),
  },
  text: {
    color: theme.palette.grey[500],
    fontSize: theme.typography.pxToRem(14),
  },
  closeButton: {
    position: 'absolute',
    fontSize: theme.typography.pxToRem(20),
    color: theme.palette.primary.contrastText,
    top: theme.spacing(1),
    right: theme.spacing(1),
  },
}));
