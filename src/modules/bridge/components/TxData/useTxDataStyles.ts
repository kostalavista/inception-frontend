import { makeStyles } from 'tss-react/mui';

export const useTxDataStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.customGrey[300],
    borderRadius: 24,
    padding: theme.spacing(2, 3),
    display: 'grid',
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(3),

    [theme.breakpoints.down('md')]: {
      padding: theme.spacing(1, 2),
      marginBottom: theme.spacing(2),
    },
  },

  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    color: theme.palette.text.primary,
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),

    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },

  valueWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),

    [theme.breakpoints.down('md')]: {
      width: '100%',
    },
  },

  amountWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),

    [theme.breakpoints.down('md')]: {
      flexDirection: 'row-reverse',
    },
  },

  value: {
    [theme.breakpoints.down('md')]: {
      fontSize: theme.typography.pxToRem(20),
    },
  },

  icon: {
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },

  network: {
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
}));
