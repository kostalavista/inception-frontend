import { makeStyles } from 'tss-react/mui';

export const useAssetLogoWithInfoStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    gap: theme.spacing(1),
    alignItems: 'center',

    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(1.5),
    },
  },

  iconBox: {
    position: 'relative',

    [theme.breakpoints.up('md')]: {
      order: -1,
    },
  },

  icon: {
    display: 'flex',
    fontSize: theme.typography.pxToRem(40),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(48),
    },

    '& svg': {
      height: '1em',
    },
  },

  chainIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    fontSize: theme.typography.pxToRem(16),
  },

  fullTitle: {
    fontSize: theme.typography.pxToRem(16),
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(20),
    },
  },

  tokenName: {
    marginTop: theme.spacing(0.5),
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(15),
  },

  menuMobile: {
    marginLeft: theme.spacing(-0.75),
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },

  menuDesktop: {
    display: 'none',

    [theme.breakpoints.up('md')]: {
      display: 'inline-flex',
      verticalAlign: 'middle',
      marginTop: '-0.15em',
      marginLeft: theme.spacing(0.5),
    },
  },
}));
