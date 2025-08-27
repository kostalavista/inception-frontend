import { makeStyles } from 'tss-react/mui';

export const useUnstakingTargetFormStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.customGrey[300],
    padding: theme.spacing(1, 2),
    borderRadius: 24,
  },

  title: {
    marginBottom: theme.spacing(1.5),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
  },

  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },

  tokenName: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  input: {
    fontSize: theme.typography.pxToRem(24),
    border: 'none',
    background: 'transparent',

    '&:focus, &:hover': {
      borderColor: theme.palette.error.main,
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
    whiteSpace: 'nowrap',
    gap: theme.spacing(1),
  },

  balanceText: {
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },

  balanceSkeleton: {
    display: 'inline-block',
  },
}));
