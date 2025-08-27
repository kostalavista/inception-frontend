import { makeStyles } from 'tss-react/mui';

export const useAssetCardStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(2),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(2.5),
    },
  },

  info: {
    display: 'grid',
    gap: theme.spacing(2),

    [theme.breakpoints.up('sm')]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  },

  amountInfo: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    gridGap: theme.spacing(1),
    alignItems: 'center',
  },

  tokenIcon: {
    fontSize: theme.typography.pxToRem(40),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(48),
    },
  },

  amountBox: {
    display: 'grid',
    gap: theme.spacing(0.5),
  },

  amount: {
    fontSize: theme.typography.pxToRem(16),
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(20),
    },
  },

  usdAmount: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(15),
  },

  buttonsBox: {
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    alignItems: 'center',
    gap: theme.spacing(1),
  },

  button: {
    fontSize: theme.typography.pxToRem(18),
    minWidth: 170,
    gap: theme.spacing(0.5),
  },

  inProgressLabel: {
    textTransform: 'uppercase',
    color: theme.palette.text.secondary,
    fontWeight: 600,
    fontSize: theme.typography.pxToRem(14),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(16),
    },
  },

  tooltipContent: {
    fontSize: theme.typography.pxToRem(14),

    '& >p': {
      margin: theme.spacing(0, 0, 1),
    },

    '& >p:last-child': {
      marginBottom: 0,
    },
  },

  expandBtn: {
    padding: theme.spacing(0.5),
    margin: theme.spacing(-0.5),
  },

  expandIcon: {
    height: 32,
    width: 32,
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.short,
    }),
    color: theme.palette.primary.main,
  },

  expandIconActive: {
    transform: 'rotate(180deg)',
  },

  historyWrapper: {
    paddingTop: theme.spacing(0.5),

    [theme.breakpoints.up('md')]: {
      paddingTop: theme.spacing(3),
    },
  },
}));
