import { makeStyles } from 'tss-react/mui';

export const useTableStyles = makeStyles()(theme => ({
  root: {
    [theme.breakpoints.up('md')]: {
      overflow: 'hidden',
      overflowX: 'auto',
    },
  },

  table: {
    display: 'block',
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
  },

  head: {
    display: 'none',

    [theme.breakpoints.up('md')]: {
      display: 'block',
      marginBottom: theme.spacing(2.5),
    },
  },

  body: {
    display: 'grid',
  },

  row: {
    display: 'grid',
    gap: theme.spacing(1.5),

    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(2),
      gridTemplateColumns: '60px 400px 200px 170px 140px',
    },

    [theme.breakpoints.up('lg')]: {
      gap: theme.spacing(7.5),
    },
  },

  headCell: {
    textAlign: 'left',
    color: theme.palette.grey[700],
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },

  bodyRow: {
    borderBottom: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(1.5, 0),

    '&:first-of-type': {
      paddingTop: 0,
    },

    [theme.breakpoints.up('md')]: {
      padding: 0,
    },
  },

  bodyCell: {
    display: 'flex',

    [theme.breakpoints.up('md')]: {
      height: theme.spacing(8),
      alignItems: 'center',
      padding: 0,
    },
  },

  bodyCellLabel: {
    marginRight: 'auto',
    color: theme.palette.grey[700],

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },

  sortLabel: {
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },

  sortLabelActive: {
    color: theme.palette.text.primary,
  },

  sortIcon: {
    width: 24,
    height: 24,
  },
}));
