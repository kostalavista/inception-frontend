import { makeStyles } from 'tss-react/mui';

export const useTotemsCardStyles = makeStyles()(theme => ({
  tooltipLabel: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
  },
  pair: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(6),
    fontSize: theme.typography.pxToRem(14),
  },
}));
