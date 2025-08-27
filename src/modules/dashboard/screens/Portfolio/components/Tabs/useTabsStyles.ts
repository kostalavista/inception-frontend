import { makeStyles } from 'tss-react/mui';

export const useTabsStyles = makeStyles()(theme => ({
  tab: {
    fontSize: theme.typography.pxToRem(22),
    color: theme.palette.text.disabled,
    fontWeight: 600,
    textTransform: 'capitalize',
    transition: theme.transitions.create(['color'], {
      duration: theme.transitions.duration.short,
    }),

    [theme.breakpoints.up('sm')]: {
      fontSize: theme.typography.pxToRem(24),
    },

    '&:hover': {
      color: theme.palette.text.primary,
    },
  },

  tabActive: {
    color: theme.palette.text.primary,
    cursor: 'default',

    '&:active': {
      transform: 'translateY(0)',
    },
  },

  tabCount: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 18,
    minWidth: 18,
    margin: theme.spacing(-1.5, 0, 0, 0.25),
    borderRadius: '50%',
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontSize: theme.typography.pxToRem(12),
    lineHeight: 1,
  },
}));
