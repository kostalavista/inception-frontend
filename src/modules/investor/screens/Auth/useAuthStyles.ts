import { makeStyles } from 'tss-react/mui';

import backgroundUrl from './assets/background.png';

export const useAuthStyles = makeStyles()(theme => ({
  root: {
    maxWidth: 1280,
    padding: theme.spacing(3, 1.5),
    background:
      theme.palette.mode === 'light'
        ? 'linear-gradient(to bottom, rgba(207, 202, 252, 0.54), rgba(246, 229, 236, 0.54))'
        : 'linear-gradient(to bottom, rgba(207, 202, 252, 0.1), rgba(246, 229, 236, 0.3))',
    position: 'relative',
    borderRadius: 24,
    margin: 'auto',

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(8, 2),
    },

    '&:before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${backgroundUrl})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'bottom center',
      mixBlendMode: 'overlay',
    },
  },
  content: {
    maxWidth: 816,
    margin: 'auto',
    position: 'relative',
    zIndex: 1,
  },
  header: {
    display: 'flex',
    marginBottom: theme.spacing(4),

    [theme.breakpoints.up('sm')]: {
      marginBottom: theme.spacing(6),
    },

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(8),
    },
  },
  decoration: {
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
  symbioticDecoration: {
    position: 'relative',
    bottom: theme.spacing(-2),
    alignSelf: 'flex-end',
  },
  title: {
    margin: 'auto',

    '&&': {
      fontSize: theme.typography.pxToRem(24),
      maxWidth: 330,

      [theme.breakpoints.up('sm')]: {
        fontSize: theme.typography.pxToRem(36),
        maxWidth: 500,
      },

      [theme.breakpoints.up('md')]: {
        fontSize: theme.typography.pxToRem(42),
        maxWidth: 580,
      },
    },

    mark: {
      background: 'none',
      color: theme.palette.orange[500],
    },
  },
  description: {
    margin: 'auto',
    marginTop: theme.spacing(1),
    fontSize: theme.typography.pxToRem(12),
    maxWidth: 330,
    textAlign: 'center',

    [theme.breakpoints.up('sm')]: {
      marginTop: theme.spacing(2),
      fontSize: theme.typography.pxToRem(16),
      maxWidth: 500,
    },

    [theme.breakpoints.up('md')]: {
      maxWidth: 'unset',
    },
  },
  connectWallet: {
    display: 'flex',
    maxWidth: 389,
    margin: 'auto',
    marginBottom: theme.spacing(4),

    [theme.breakpoints.up('sm')]: {
      marginBottom: theme.spacing(6),
    },

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(8),
    },
  },
}));
