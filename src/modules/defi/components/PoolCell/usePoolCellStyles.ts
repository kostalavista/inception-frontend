import { makeStyles } from 'tss-react/mui';

export const usePoolCellStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    gap: theme.spacing(1),
    alignItems: 'center',
  },

  tokens: {
    fontSize: 48,
    display: 'flex',

    [theme.breakpoints.up('md')]: {
      fontSize: 24,
    },
  },

  token: {
    '&:not(:first-child)': {
      marginLeft: theme.spacing(-2),
      position: 'relative',
      zIndex: 1,

      [theme.breakpoints.up('md')]: {
        marginLeft: theme.spacing(-1),
      },
    },
  },

  title: {
    fontSize: theme.typography.pxToRem(20),
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(14),
    },
  },
}));
