import { makeStyles } from 'tss-react/mui';

export const useNetworkStyles = makeStyles()(theme => ({
  root: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'flex-start',
    minHeight: 58,
    backgroundColor: theme.palette.background.paper,
    borderRadius: 50,
    padding: theme.spacing(0, 2.5),
    fontSize: '1rem',
    fontWeight: 400,
    border: `1px solid ${theme.palette.divider}`,

    [theme.breakpoints.up('md')]: {
      border: 'none',
    },
  },

  disabled: {
    '&&&': {
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.primary,
    },
  },

  icon: {
    fontSize: theme.typography.pxToRem(36),
  },
}));
