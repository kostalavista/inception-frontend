import { makeStyles } from 'tss-react/mui';

export const useConncectedWalletStyles = makeStyles()(theme => ({
  root: {
    height: 58,
    padding: theme.spacing(0, 2.5),

    fontSize: '1rem',
    fontWeight: 400,
    borderRadius: 50,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    gap: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      border: 'none',
      width: 250,
    },

    [theme.breakpoints.up('lg')]: {
      height: 58,
    },

    '&:hover': {
      backgroundColor: theme.palette.background.paper,

      [theme.breakpoints.up('md')]: {
        boxShadow: '0px 12px 10px -8px rgba(0, 0, 0, 0.13)',
      },
    },
  },

  active: {
    [theme.breakpoints.up('md')]: {
      boxShadow: '0px 12px 10px -8px rgba(0, 0, 0, 0.13)',
    },
  },

  walletIcon: {
    display: 'flex',
    fontSize: theme.typography.pxToRem(32),
    color: theme.palette.text.secondary,
  },

  angleDownIcon: {
    display: 'block',
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(32),
    marginLeft: 'auto',
    marginRight: theme.spacing(-1),
  },

  tooltipBox: {
    borderRadius: 20,
    width: `calc(100vw - ${theme.spacing(4)})`,
    maxWidth: 'none',
    backgroundColor: theme.palette.background.paper,
    boxShadow:
      '0px 8px 12px 0px rgba(22, 18, 35, 0.12), 0px 0px 2px 0px rgba(22, 18, 35, 0.20)',

    [theme.breakpoints.up('sm')]: {
      width: 288,
    },

    [theme.breakpoints.up('md')]: {
      width: 250,
    },
  },

  tooltipArrow: {
    color: theme.palette.background.paper,
  },

  copyButton: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    padding: theme.spacing(1, 0),
    marginBottom: theme.spacing(1),
    color: theme.palette.text.secondary,
    fontSize: '1rem',
    fontFamily: 'inherit',
    transition: 'color 0.2s',

    '&:hover': {
      color: theme.palette.text.primary,
    },
  },

  copyIcon: {
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(24),
    lineHeight: 1,
  },

  disconnectButton: {
    display: 'flex',

    [theme.breakpoints.up('md')]: {
      paddingTop: theme.spacing(1),
      paddingBottom: theme.spacing(1),
      fontSize: theme.typography.pxToRem(18),
    },
  },
}));
