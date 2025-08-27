import { makeStyles } from 'tss-react/mui';

export const useFooterRightsStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,

    [theme.breakpoints.up('sm')]: {
      fontSize: '0.875rem',
    },
  },

  divider: {
    margin: theme.spacing(0, 1),

    '&::before': {
      content: '""',
      display: 'block',
      width: 1,
      height: '0.75em',
      backgroundColor: theme.palette.text.secondary,
    },
  },

  emailLink: {
    color: 'inherit',
    textDecoration: 'none',
    transition: 'color 0.2s',

    '&:hover': {
      textDecoration: 'underline',
      color: theme.palette.primary.main,
    },
  },

  lightPaperBtn: {
    display: 'flex',
    alignItems: 'center',
  },
}));
