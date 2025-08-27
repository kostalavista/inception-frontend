import { makeStyles } from 'tss-react/mui';

export const useRestakingProgressItemStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0.5, 0),

    '&+&': {
      borderTop: `1px solid ${theme.palette.secondary.main}`,
    },
  },

  title: {
    flexGrow: 1,
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(12),
  },
}));
