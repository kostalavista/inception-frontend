import { makeStyles } from 'tss-react/mui';

export const useTotalInfoStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(0.5, 1),
    border: `1px solid ${theme.palette.grey[500]}`,
    borderRadius: 8,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 20,
    fontSize: theme.typography.pxToRem(12),
    gap: theme.spacing(1),
  },
  large: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },
  totalTitle: {
    whiteSpace: 'nowrap',
  },
  totalText: {
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },
}));
