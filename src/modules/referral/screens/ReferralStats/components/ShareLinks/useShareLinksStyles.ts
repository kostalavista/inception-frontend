import { makeStyles } from 'tss-react/mui';

export const useShareLinksStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2.5),

    [theme.breakpoints.up('sm')]: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1.5, 3),
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    textDecoration: 'none',
    transition: theme.transitions.create('color', {
      duration: theme.transitions.duration.short,
    }),

    '&&': {
      color: theme.palette.text.primary,

      '&:hover': {
        color: theme.palette.text.secondary,
      },
    },

    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(1),
    },
  },
  icon: {
    width: '1em',
    height: '1em',
    fontSize: 20,

    [theme.breakpoints.up('md')]: {
      fontSize: 24,
    },
  },
}));
