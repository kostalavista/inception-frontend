import { makeStyles } from 'tss-react/mui';

export const useBridgeReceiveInfoStyles = makeStyles()(theme => ({
  title: {
    marginBottom: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  amountWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(0.5),
  },

  tokenName: {
    fontSize: theme.typography.pxToRem(14),
  },

  tokenWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.625),
  },

  amount: {
    fontSize: theme.typography.pxToRem(24),
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },

  description: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
  },

  networkWrap: {
    display: 'flex',
    alignItems: 'center',
    fontSize: theme.typography.pxToRem(10),
    gap: theme.spacing(0.25),
    color: theme.palette.text.secondary,
  },

  on: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(10),
  },

  amountUsd: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(10),
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },
}));
