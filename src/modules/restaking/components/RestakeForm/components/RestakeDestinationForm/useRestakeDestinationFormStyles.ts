import { makeStyles } from 'tss-react/mui';

export const useRestakeDestinationFormStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.customGrey[300],
    padding: theme.spacing(2),
    borderRadius: 8,

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(1, 2),
      borderRadius: 24,
    },
  },

  title: {
    marginBottom: theme.spacing(1.5),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  amountWrap: {
    display: 'flex',
    gap: theme.spacing(1),
    flexDirection: 'column',
    marginBottom: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      gap: theme.spacing(1.5),
      alignItems: 'center',
    },
  },

  balanceWrap: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    lineHeight: theme.spacing(2.5),
    fontSize: theme.typography.pxToRem(12),
    marginTop: theme.spacing(0.5),
  },

  bonusBox: {
    padding: theme.spacing(0.5, 1),
    background: theme.palette.success.light,
    color: theme.palette.success.contrastText,
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    borderRadius: 84,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },

  amountUsdValue: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '50%',

    [theme.breakpoints.up('md')]: {
      maxWidth: '70%',
    },
  },
}));
