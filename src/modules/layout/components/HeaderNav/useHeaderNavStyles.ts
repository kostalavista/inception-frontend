import { makeStyles } from 'tss-react/mui';

export const useHeaderNavStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  link: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1, 1.5),

    fontSize: '1rem',
    color: theme.palette.text.disabled,
    textDecoration: 'none',
    transition: 'color 0.2s',

    '&:hover': {
      color: theme.palette.primary.main,
    },

    '&:active': {
      transform: 'translateY(1px)',
    },
  },

  linkActive: {
    color: theme.palette.primary.main,
  },

  linkIcon: {
    width: 24,
    height: 24,
  },
}));
