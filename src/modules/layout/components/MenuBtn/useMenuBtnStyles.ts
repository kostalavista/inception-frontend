import { makeStyles } from 'tss-react/mui';

export const useMenuBtnStyles = makeStyles()(theme => ({
  root: {
    height: 40,
    minWidth: 40,
    borderRadius: 40,
    padding: theme.spacing(0, 1.5),
    gap: theme.spacing(1.5),

    [theme.breakpoints.up('md')]: {
      height: 58,
      width: 58,
    },
  },

  active: {
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,

    [theme.breakpoints.up('md')]: {
      border: 'none',
    },
  },

  icon: {
    height: 24,
  },

  walletIcon: {
    display: 'flex',
    fontSize: 32,

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
}));
