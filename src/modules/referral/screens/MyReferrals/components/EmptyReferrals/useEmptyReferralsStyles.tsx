import { makeStyles } from 'tss-react/mui';

export const useEmptyReferralsStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.secondary.main,
    minHeight: 220,
  },
  button: {
    borderRadius: 16,
    fontSize: theme.typography.pxToRem(18),
  },
}));
