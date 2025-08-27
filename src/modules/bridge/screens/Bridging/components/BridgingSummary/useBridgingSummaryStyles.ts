import { makeStyles } from 'tss-react/mui';

export const useBridgingGroupStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    background: theme.palette.customGrey[300],
    borderRadius: 24,
    padding: theme.spacing(1, 2),
  },

  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),

    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },

  asset: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.625),
  },

  amountWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
  },

  amount: {
    fontWeight: 400,
    fontSize: theme.typography.pxToRem(24),
  },
}));
