import { makeStyles } from 'tss-react/mui';

export const useBridgeNetworksControlStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing(2),

    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
      gap: theme.spacing(1),
      alignItems: 'stretch',
    },
  },
  column: {
    display: 'grid',
    gap: theme.spacing(1.5),
    width: '100%',
  },
  label: {
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
  },
}));
