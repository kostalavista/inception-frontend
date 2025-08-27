import { makeStyles } from 'tss-react/mui';

import { getRem } from 'modules/common/utils/styles/getRem';

export const useTxStatusStyles = makeStyles()(theme => ({
  root: {
    position: 'relative',
    padding: theme.spacing(5, 2, 2),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(7, 7.5, 6),
    },
  },

  title: {
    textAlign: 'center',
    marginBottom: theme.spacing(2),
  },

  spinner: {
    display: 'inline-block',
    marginLeft: theme.spacing(1),
  },

  subTitle: {
    textAlign: 'center',
    margin: theme.spacing(0, 0, 5),
    color: theme.palette.text.secondary,
  },

  infoList: {
    margin: theme.spacing(4, 0, 4),

    [theme.breakpoints.up('md')]: {
      margin: theme.spacing(3, 0),
    },
  },

  quote: {
    marginBottom: theme.spacing(4),
  },

  closeBtn: {
    position: 'absolute',
    top: theme.spacing(1),
    right: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      top: theme.spacing(3),
      right: theme.spacing(3),
    },
  },

  infoRow: {
    display: 'grid',
    gap: theme.spacing(1),
    margin: 0,
    padding: theme.spacing(1, 0),

    [theme.breakpoints.up('sm')]: {
      gridTemplateColumns: '1fr auto',
      alignItems: 'center',
      padding: theme.spacing(2, 0),
    },

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(3, 0),
    },

    '&:not(:last-child)': {
      borderBottom: `1px solid ${theme.palette.divider}`,
    },
  },

  infoRowTitle: {
    color: theme.palette.text.secondary,
    fontSize: '1rem',
    fontWeight: 500,
  },

  infoRowDescr: {
    color: theme.palette.text.primary,
    fontSize: getRem(18),
    marginLeft: 0,
  },

  txHash: {
    display: 'flex',
    alignItems: 'center',
  },

  txHashBtnPlace: {
    '& + &': {
      marginLeft: theme.spacing(-1),
    },
  },

  txHashBtn: {
    fontSize: theme.typography.pxToRem(24),
    transition: 'color 0.2s',
    color: theme.palette.grey[900],
    padding: theme.spacing(0, 1),

    '&:hover': {
      background: 'none',
      color: theme.palette.primary.main,
    },
  },

  txHashIcon: {
    width: 16,
    height: 16,
    color: theme.palette.primary.main,
  },
}));
