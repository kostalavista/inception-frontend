import { makeStyles } from 'tss-react/mui';

export const useBridgingGroupStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(3.125),
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(36),
    letterSpacing: '-0.01em',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2, 3),
    borderRadius: 24,
    backgroundColor: theme.palette.background.paper,
  },
}));
