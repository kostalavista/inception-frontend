import { makeStyles } from 'tss-react/mui';

export const useRestakeSummaryStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(0.5, 1),
    border: `1px solid ${theme.palette.grey[500]}`,
    borderRadius: 8,
    margin: theme.spacing(1.5, 0),
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 20,
    fontSize: theme.typography.pxToRem(12),
  },
  large: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },
  totalReceiveValue: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '70%',
  },
}));
