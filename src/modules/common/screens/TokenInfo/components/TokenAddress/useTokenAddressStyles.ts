import { makeStyles } from 'tss-react/mui';

export const useTokenAddressStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexFlow: 'row wrap',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1, 2.5),
    backgroundColor: theme.palette.background.default,
    borderRadius: 20,
    textAlign: 'left',
    minHeight: 42,

    [theme.breakpoints.up('sm')]: {
      display: 'inline-flex',
    },
  },

  label: {
    color: theme.palette.text.secondary,
    width: '100%',

    [theme.breakpoints.up('sm')]: {
      width: 'auto',
    },
  },

  btn: {
    fontSize: theme.typography.pxToRem(24),
    transition: 'color 0.2s',
    margin: theme.spacing(-1),
    color: theme.palette.primary.main,

    '&:hover': {
      background: 'none',
    },
  },

  icon: {
    width: '1em',
    height: '1em',
  },
}));
