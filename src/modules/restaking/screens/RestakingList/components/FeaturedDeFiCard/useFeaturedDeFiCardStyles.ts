import { makeStyles } from 'tss-react/mui';

export const useFeaturedDeFiCardStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(2.5, 2),
    borderRadius: 20,
    position: 'relative',

    color: theme.palette.common.white,
    backgroundImage: 'linear-gradient(71deg, #6B60C0 5%, #3B317C 80%)',
    overflow: 'hidden',

    [theme.breakpoints.up('md')]: {
      minHeight: 200,
      padding: theme.spacing(2, 3),
    },
  },
  container: {
    display: 'flex',
    gap: theme.spacing(3),
  },
  pools: {
    overflow: 'hidden',
    marginTop: theme.spacing(-1),
    padding: theme.spacing(1, 0, 0.25),
  },
  pool: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexShrink: 0,
    minWidth: 0,
    flex: '0 0 100%',
  },
  poolInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    margin: theme.spacing(2, 0),
  },
  tokenIcon: {
    fontSize: theme.typography.pxToRem(28),
  },
  aprBox: {
    marginBottom: theme.spacing(1),
    position: 'relative',
  },
  aprLabel: {
    position: 'absolute',
    fontSize: theme.typography.pxToRem(12),
    right: theme.spacing(1),
    top: theme.spacing(-1),
  },
  apr: {
    fontSize: theme.typography.pxToRem(40),
    fontWeight: 700,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(56),
    },
  },
  restakeButton: {
    minHeight: 32,
    borderRadius: 8,
  },
}));
