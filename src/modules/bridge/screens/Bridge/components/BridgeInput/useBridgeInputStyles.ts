import { makeStyles } from 'tss-react/mui';

export const useBridgeInputStyles = makeStyles()(theme => ({
  title: {
    marginBottom: theme.spacing(1.5),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  inputGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),

    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
    },
  },

  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    width: '100%',
  },

  asset: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.625),
    minWidth: `calc(50% - 28px)`,

    [theme.breakpoints.down('md')]: {
      minWidth: 'none',
      width: '100%',
    },
  },

  tokenName: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(12),
  },

  input: {
    fontSize: theme.typography.pxToRem(24),
    border: 'none',
    background: 'transparent',
    textAlign: 'right',

    '&:focus, &:hover': {
      borderColor: theme.palette.error.main,
    },

    [theme.breakpoints.down('md')]: {
      textAlign: 'left',
    },
  },

  maxButton: {
    height: 24,
    padding: theme.spacing(0, 0.5),
    backgroundColor: theme.palette.primary.main,
    borderRadius: 8,
    textTransform: 'uppercase',
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    fontFamily: theme.typography.fontFamily,
    color: theme.palette.primary.contrastText,

    '&:disabled': {
      opacity: 0.6,
    },
  },

  balanceWrap: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    lineHeight: theme.spacing(2.5),
    fontSize: theme.typography.pxToRem(12),
    marginTop: theme.spacing(0.5),
    gap: theme.spacing(1),
    color: theme.palette.text.secondary,
  },

  balance: {
    whiteSpace: 'pre',
  },

  balanceSkeleton: {
    display: 'inline-block',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },

  amountText: {
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },
}));
