import { makeStyles } from 'tss-react/mui';

export const useTokenInfoModalContentStyles = makeStyles()(theme => ({
  root: {
    marginTop: theme.spacing(-3),
    textAlign: 'center',
    padding: theme.spacing(0, 2, 3),

    [theme.breakpoints.up('md')]: {
      marginTop: theme.spacing(-2),
      padding: theme.spacing(0, 7.5, 5),
    },
  },

  title: {
    marginBottom: theme.spacing(2),
  },

  text: {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(1.5),
    lineHeight: 1.5,
  },

  rateText: {
    fontWeight: 500,
    marginBottom: theme.spacing(3),
  },

  btn: {
    marginTop: theme.spacing(4),

    [theme.breakpoints.up('md')]: {
      marginTop: theme.spacing(6),
    },
  },
}));
