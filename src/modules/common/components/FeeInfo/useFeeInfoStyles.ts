import { makeStyles } from 'tss-react/mui';

export const useFeeInfoStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: theme.typography.pxToRem(18),
  },

  label: {
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
  },
}));
