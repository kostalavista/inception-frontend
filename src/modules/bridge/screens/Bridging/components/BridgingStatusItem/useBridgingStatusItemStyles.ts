import { makeStyles } from 'tss-react/mui';

export const useBridgingStatusItemStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    width: '100%',
  },
  label: {
    fontSize: theme.typography.pxToRem(12),
    color: theme.palette.grey[700],
  },
  value: {
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
  },
}));
