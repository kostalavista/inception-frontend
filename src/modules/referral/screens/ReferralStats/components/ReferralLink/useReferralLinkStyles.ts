import { makeStyles } from 'tss-react/mui';

export const useReferralLinkStyles = makeStyles()(theme => ({
  linkBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    padding: theme.spacing(3, 2.5),
    border: '1px solid',
    borderColor: theme.palette.grey[500],
    borderRadius: '8px',
  },

  linkText: {
    maxWidth: 190,

    [theme.breakpoints.up('sm')]: {
      maxWidth: 300,
    },
  },
  copyButton: {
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

  copyIcon: {
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(24),
    lineHeight: 1,
  },
}));
