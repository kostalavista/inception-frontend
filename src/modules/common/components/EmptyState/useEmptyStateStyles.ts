import { makeStyles } from 'tss-react/mui';

export const useEmptyStateStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    minHeight: 320,
    textAlign: 'center',
    padding: theme.spacing(2.5),
    borderRadius: 24,
  },

  logo: {
    height: 48,
    marginBottom: theme.spacing(2),
  },

  title: {
    fontSize: theme.typography.pxToRem(20),
    fontWeight: 500,
  },

  text: {
    marginTop: theme.spacing(1),
    color: theme.palette.text.secondary,
  },

  buttonBox: {
    minWidth: 185,
    marginTop: theme.spacing(2),
  },
}));
