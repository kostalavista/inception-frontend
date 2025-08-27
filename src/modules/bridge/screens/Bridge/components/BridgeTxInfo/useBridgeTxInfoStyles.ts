import { makeStyles } from 'tss-react/mui';

export const useBridgeTxInfoStyles = makeStyles()(theme => ({
  root: {
    borderRadius: 8,
    border: `1px solid ${theme.palette.grey[500]}`,
    padding: theme.spacing(0.5, 1),
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(12),

    [theme.breakpoints.down('md')]: {
      padding: theme.spacing(0.5, 1, 0.25),
    },
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 20,
  },
}));
