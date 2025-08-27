import { makeStyles } from 'tss-react/mui';

export const useAddressCellStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.25),

    [theme.breakpoints.up('md')]: {
      width: '100%',
    },
  },
  button: {
    padding: 0,
    color: theme.palette.text.primary,
    fontSize: '1rem',
    fontFamily: 'inherit',
    transition: theme.transitions.create('color', {
      duration: theme.transitions.duration.short,
    }),

    '&:hover': {
      color: theme.palette.text.secondary,
    },
  },

  icon: {
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(20),
    lineHeight: 1,
  },
}));
