import { makeStyles } from 'tss-react/mui';

export const useReceiveInfoStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.customGrey[300],
    padding: theme.spacing(1, 2),
    borderRadius: 24,
  },

  title: {
    marginBottom: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },

  asset: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.625),
  },

  tokenName: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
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

  amount: {
    fontSize: theme.typography.pxToRem(24),
    textAlign: 'right',
    width: '100%',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },
}));
