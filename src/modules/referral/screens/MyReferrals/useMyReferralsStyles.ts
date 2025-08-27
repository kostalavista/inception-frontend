import { makeStyles } from 'tss-react/mui';

export const useMyReferralsStyles = makeStyles()(theme => ({
  root: {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    padding: theme.spacing(2.5),
    gap: theme.spacing(3),
    display: 'flex',
    flexDirection: 'column',

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(5.25, 7.5),
      gap: theme.spacing(7.5),
    },
  },
}));
