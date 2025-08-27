import { makeStyles } from 'tss-react/mui';

export const useRestakingLinksStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    gap: theme.spacing(2),
    paddingBottom: theme.spacing(1.5),
    borderBottom: `1px solid ${theme.palette.secondary.main}`,
    marginBottom: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      paddingBottom: theme.spacing(0.5),
      marginBottom: theme.spacing(2),
    },
  },

  link: {
    color: theme.palette.primary.main,
    opacity: 0.5,
    textDecoration: 'none',
    fontWeight: 500,
    letterSpacing: '-0.02em',
    fontSize: theme.typography.pxToRem(16),
    transition: theme.transitions.create('color', {
      duration: theme.transitions.duration.short,
    }),

    '&:hover': {
      color: theme.palette.text.primary,
    },

    '&:active': {
      transform: 'translateY(1px)',
    },
  },

  linkActive: {
    cursor: 'default',
    color: theme.palette.primary.main,
    opacity: 1,

    '&:active': {
      transform: 'none',
    },
  },

  linkDisabled: {
    cursor: 'not-allowed',
    opacity: 0.2,
    pointerEvents: 'none',
  },
}));
