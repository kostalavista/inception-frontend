import { makeStyles } from 'tss-react/mui';

export const useInstantUnstakeStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.customGrey[300],
    padding: theme.spacing(1, 2, 2),
    borderRadius: 24,
    marginTop: theme.spacing(1.25),

    [theme.breakpoints.up('md')]: {
      marginTop: theme.spacing(2),
    },
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
    marginBottom: theme.spacing(1.5),
  },
  titleIcon: {
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(16),
  },
  poolInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
    fontSize: theme.typography.pxToRem(10),

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      gap: theme.spacing(4.5),
    },
  },
  poolInfoItem: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),

    '&::before': {
      content: '""',
      width: 6,
      height: 6,
      borderRadius: '50%',
      backgroundColor: theme.palette.text.secondary,
    },

    strong: {
      fontWeight: 500,
    },
  },
  list: {
    fontSize: theme.typography.pxToRem(12),
    padding: 0,
    margin: 0,
    listStylePosition: 'inside',

    'li:not(:last-of-type)': {
      marginBottom: theme.spacing(1),
    },
  },
  listItem: {
    '&:not(:last-of-type)': {
      marginBottom: theme.spacing(1),
    },
  },
  listItemIcon: {
    verticalAlign: 'text-bottom',
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(16),
  },
}));
