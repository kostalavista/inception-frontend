import { makeStyles } from 'tss-react/mui';

export const useAppModeLayoutStyles = makeStyles()(theme => ({
  titleBox: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(2.5),

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(3.5),
    },
  },
  title: {
    fontSize: theme.typography.pxToRem(24),
    marginRight: 'auto',
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(36),
      marginRight: 0,
    },
  },
  icon: {
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(32),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(48),
    },
  },
  contentBox: {
    display: 'flex',
    gap: theme.spacing(3),
    flexDirection: 'column',

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      gap: theme.spacing(10),
    },
  },
}));
