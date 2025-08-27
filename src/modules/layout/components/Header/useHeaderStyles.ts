import { makeStyles } from 'tss-react/mui';

export const useHeaderStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(0.5, 0),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(2, 0),
    },
  },

  container: {
    display: 'grid',
    gridTemplateColumns: 'auto auto',
    justifyContent: 'space-between',
    alignItems: 'center',

    [theme.breakpoints.up('lg')]: {
      gridTemplateColumns: 'auto auto auto',
    },
  },

  logoBtn: {
    padding: theme.spacing(1, 2),
    marginLeft: theme.spacing(-2),
  },

  logoIcon: {
    display: 'block',
    height: 36,
    width: 'auto',

    [theme.breakpoints.up('md')]: {
      height: 45,
    },
  },

  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
  },

  actionsWithWallet: {},

  toggle: {
    flexShrink: 0,
    marginRight: -12,

    [theme.breakpoints.up('lg')]: {
      display: 'none',
    },
  },

  toggleWithWallet: {
    marginRight: 0,
  },

  connectSlot: {
    display: 'none',

    [theme.breakpoints.up('md')]: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(2),
    },
  },
}));
