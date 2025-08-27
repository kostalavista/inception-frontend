import { makeStyles } from 'tss-react/mui';

export const useTotalRewardsStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.secondary.main,
    borderRadius: 20,
    padding: theme.spacing(2.5, 3),

    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: theme.spacing(2),

    [theme.breakpoints.up('md')]: {
      minHeight: '212px',
    },
  },
  icon: {
    width: 32,
  },
}));
