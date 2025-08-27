import { makeStyles } from 'tss-react/mui';

export const useBridgingSummaryItemStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    width: '100%',

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  },
  label: {
    fontSize: theme.typography.pxToRem(18),
    color: theme.palette.grey[600],
  },
  value: {
    fontSize: theme.typography.pxToRem(18),
    fontWeight: 500,
  },
}));
