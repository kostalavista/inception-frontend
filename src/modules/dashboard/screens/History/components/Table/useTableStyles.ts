import { makeStyles } from 'tss-react/mui';

export const useTableStyles = makeStyles()(theme => ({
  tableBox: {
    padding: theme.spacing(0.5, 2),

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(1, 4, 3),
    },
  },

  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },

  head: {
    [theme.breakpoints.down('md')]: {
      position: 'absolute',
      width: 1,
      height: 1,
      margin: -1,
      clip: 'rect(0 0 0 0)',
      overflow: 'hidden',
      border: 'none',
    },
  },

  cell: {
    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(1, 2),
    },

    '&:first-of-type': {
      [theme.breakpoints.up('md')]: {
        paddingLeft: 0,
      },
    },

    '&:last-of-type': {
      [theme.breakpoints.up('md')]: {
        paddingRight: 0,
      },
    },
  },

  headCell: {
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    textAlign: 'left',
    fontWeight: 600,
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(16),
  },

  bodyRow: {
    display: 'grid',
    gap: theme.spacing(1.5),
    borderTop: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(1.5, 0),

    [theme.breakpoints.up('md')]: {
      display: 'table-row',
      border: 'none',
      padding: 0,
    },

    '&:first-of-type': {
      border: 'none',
    },
  },

  bodyCell: {
    display: 'flex',
    textAlign: 'right',
    lineHeight: 'normal',

    [theme.breakpoints.up('md')]: {
      height: theme.spacing(9),
      display: 'table-cell',
      textAlign: 'inherit',
      borderTop: `1px solid ${theme.palette.divider}`,
      fontSize: theme.typography.pxToRem(15),
    },

    [theme.breakpoints.up('lg')]: {
      fontSize: theme.typography.pxToRem(16),
    },
  },

  bodyCellLabel: {
    marginRight: 'auto',
    color: theme.palette.text.secondary,

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
}));
