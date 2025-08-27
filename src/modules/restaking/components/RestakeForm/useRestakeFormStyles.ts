import { makeStyles } from 'tss-react/mui';

export const useRestakeFormStyles = makeStyles()(theme => ({
  root: {
    position: 'relative',
  },

  form: {
    borderRadius: 8,
    padding: theme.spacing(2),
    background: theme.palette.background.paper,

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(2, 3),
      borderRadius: theme.spacing(0, 0, 3, 3),
    },
  },

  formTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    paddingBottom: theme.spacing(1.75),
    paddingLeft: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      background: theme.palette.background.paper,
      paddingBottom: theme.spacing(2),
      paddingLeft: 0,
      borderRadius: theme.spacing(3, 3, 0, 0),
      padding: theme.spacing(2, 3, 0),
    },
  },

  mark: {
    position: 'absolute',
    right: 0,
    top: -16,

    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },

  decoration: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    margin: theme.spacing(1, 0),
    color: theme.palette.info.contrastText,
  },

  button: {
    minHeight: 40,
    borderRadius: 16,
  },
}));
