import { makeStyles } from 'tss-react/mui';

export const useNotConnectedStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: theme.spacing('20vh', 1),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(5, 1),
      height: 500,
    },
  },

  title: {
    maxWidth: 600,
    margin: theme.spacing(0, 0, 3),
  },

  btn: {
    width: 230,
  },
}));
