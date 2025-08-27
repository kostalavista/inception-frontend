import { makeStyles } from 'tss-react/mui';

export const useSocialsStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
  },

  link: {
    color: theme.palette.text.secondary,
    transition: 'color 0.2s',
    background: 'none',
    minWidth: 0,
    padding: theme.spacing(1),

    '&:hover': {
      color: theme.palette.primary.main,
      background: 'none',
    },
  },

  icon: {
    width: '1em',
    height: '1em',
    fontSize: 24,
  },
}));
