import { makeStyles } from 'tss-react/mui';

export const useDefiFiltersStyles = makeStyles()(theme => ({
  filters: {
    display: 'flex',
    gap: theme.spacing(3, 4),
    flexWrap: 'wrap',

    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
      gap: theme.spacing(2),
    },
  },
  filterBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
  },
  filterBoxFull: {
    width: '100%',
    flexGrow: 1,
  },
  filterLabel: {
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,

    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
  filterSelectRoot: {
    boxShadow: 'none',
  },
  filterSelect: {
    '&&': {
      minHeight: 44,
      minWidth: 70,
    },
  },

  hideMobile: {
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },

  controlBox: {
    display: 'none',

    [theme.breakpoints.up('md')]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing(2),
      marginTop: theme.spacing(4),
    },
  },

  clearAll: {
    gap: theme.spacing(1),
    padding: 0,
    minHeight: 'auto',
    minWidth: 'auto',
    background: 'transparent',
    borderRadius: 0,
    fontSize: theme.typography.pxToRem(16),

    '&:hover': {
      background: 'transparent',
    },
  },

  clearAllIcon: {
    width: '1em',
    height: '1em',
    fontSize: theme.typography.pxToRem(16),
  },

  searchInput: {
    width: '100%',
    borderRadius: 24,
    background: theme.palette.background.paper,
    border: 'none',
    padding: theme.spacing(0, 2),
    minHeight: 46,
    maxWidth: 326,
  },

  filterCategory: {
    [theme.breakpoints.down('md')]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
    },
  },
}));
