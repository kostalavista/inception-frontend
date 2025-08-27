import { makeStyles } from 'tss-react/mui';

export const useUnstakingProgressStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(3.125),
  },

  title: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(36),
    letterSpacing: '-0.01em',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2, 3),
    borderRadius: 24,
    backgroundColor: theme.palette.background.paper,
  },

  summary: {
    display: 'flex',
    flexDirection: 'column',
    background: theme.palette.customGrey[300],
    borderRadius: 24,
    padding: theme.spacing(1, 2),
  },

  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
    minHeight: 40,

    '&:not(:last-of-type)': {
      paddingBottom: theme.spacing(1),
      borderBottom: `1px solid ${theme.palette.secondary.main}`,
      marginBottom: theme.spacing(1),
      minHeight: 48,
    },

    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },

  asset: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.625),
  },

  amountWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
  },

  amount: {
    fontWeight: 400,
    fontSize: theme.typography.pxToRem(24),
  },

  progressList: {
    margin: theme.spacing(0),
    listStyle: 'none',
    border: `1px solid ${theme.palette.secondary.main}`,
    borderRadius: 8,
    padding: theme.spacing(1),
  },

  status: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    width: '100%',
  },
  label: {
    fontSize: theme.typography.pxToRem(12),
    color: theme.palette.grey[700],
  },
  value: {
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
  },

  notification: {
    fontSize: theme.typography.pxToRem(12),
    textAlign: 'center',
  },

  action: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),

    '&.Mui-disabled': {
      backgroundColor: 'transparent',
      border: `1px solid ${theme.palette.primary.main}`,
    },
  },

  portfolio: {
    backgroundColor: 'transparent',
    border: `1px solid ${theme.palette.primary.main}`,
    color: theme.palette.primary.main,
  },
}));
