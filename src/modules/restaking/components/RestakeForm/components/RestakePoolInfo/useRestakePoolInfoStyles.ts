import { makeStyles } from 'tss-react/mui';

export const useRestakePoolInfoStyles = makeStyles()(theme => ({
  root: {
    background: theme.palette.customGrey[300],
    padding: theme.spacing(2),
    borderRadius: 8,
    marginTop: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(1, 3),
      borderRadius: 24,
    },
  },

  title: {
    marginBottom: theme.spacing(1),
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  statsBox: {
    background: theme.palette.secondary.main,
    color: theme.palette.secondary.contrastText,
    padding: theme.spacing(1.5, 1),
    borderRadius: 8,
  },

  statsItems: {
    display: 'grid',
    alignItems: 'center',
    justifyContent: 'space-between',
    gridTemplateColumns: '1fr 1px 1fr 1px 1fr',
  },
  statsItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  statsItemValue: {
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
    marginBottom: theme.spacing(0.5),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(16),
    },
  },
  statsItemSubtitle: {
    fontSize: theme.typography.pxToRem(12),
    color: theme.palette.text.secondary,
  },
  pointsBox: {
    margin: theme.spacing(1, 0),
    padding: theme.spacing(1),
    borderRadius: 8,
    border: `1px solid ${theme.palette.secondary.main}`,
  },
  point: {
    height: 24,
    background: theme.palette.background.paper,
    color: theme.palette.text.secondary,
    fontSize: 12,
    fontWeight: 500,
  },
  flashUnstakeAvailable: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    marginTop: theme.spacing(1),
  },
  flashUnstakeIcon: {
    fontSize: theme.typography.pxToRem(12),
  },
}));
