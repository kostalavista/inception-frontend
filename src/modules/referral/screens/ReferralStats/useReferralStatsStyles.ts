import { makeStyles } from 'tss-react/mui';

export const useReferralStatsStyles = makeStyles()(theme => ({
  root: {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    padding: theme.spacing(2.5),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(5.25, 7.5),
    },
  },
  bodyGrid: {
    display: 'grid',
    gap: theme.spacing(4),

    [theme.breakpoints.up('lg')]: {
      gap: theme.spacing(7.5),
    },
  },
  bodyGridWithSocial: {
    [theme.breakpoints.up('lg')]: {
      gridTemplateColumns: '1fr 1fr',
    },
  },
  statsGrid: {
    display: 'grid',
    gap: theme.spacing(2),

    [theme.breakpoints.up('sm')]: {
      gridTemplateColumns: '1fr 1fr',
    },
  },
}));
