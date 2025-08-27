import { makeStyles } from 'tss-react/mui';

export const useCardStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(2.5, 2.5),
    borderRadius: '20px',
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    display: 'flex',
    flexDirection: 'column',

    [theme.breakpoints.up('md')]: {
      minHeight: 170,
      padding: theme.spacing(2.5, 3),
    },
  },
  title: {
    display: 'inline-flex',
    alignItems: 'center',
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(2),
    width: '100%',
  },
}));
