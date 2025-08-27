import { makeStyles } from 'tss-react/mui';

export const useAssetHistoryStyles = makeStyles()(theme => ({
  table: {
    display: 'block',
    fontSize: theme.typography.pxToRem(15),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(16),
    },
  },

  tableHead: {
    display: 'none',

    [theme.breakpoints.up('md')]: {
      display: 'block',
      paddingBottom: theme.spacing(2),
      borderBottom: `1px solid ${theme.palette.divider}`,
      marginBottom: theme.spacing(3),
    },
  },

  tableBody: {
    display: 'block',

    [theme.breakpoints.up('md')]: {
      display: 'grid',
      gap: theme.spacing(2.5),
    },
  },

  row: {
    display: 'grid',
    gap: theme.spacing(1.5),
    borderBottom: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(1.5, 0),

    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: '250px 190px 190px 160px',
      justifyContent: 'space-between',
      padding: 0,
      gap: 0,
      borderBottom: 'none',
    },

    [theme.breakpoints.up('lg')]: {
      gridTemplateColumns: 'repeat(3, 300px) 220px',
    },

    '&:last-of-type': {
      borderBottom: 'none',
    },
  },

  headCell: {
    color: theme.palette.text.secondary,
    fontWeight: 500,
  },

  bodyCell: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
  },

  cellLabel: {
    color: theme.palette.text.secondary,
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },

  txHash: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },

  txHashBtn: {
    fontSize: theme.typography.pxToRem(20),
    transition: 'color 0.2s',
    padding: theme.spacing(0),

    '&:hover': {
      background: 'none',
      color: theme.palette.primary.main,
    },
  },

  txHashIcon: {
    width: '1em',
    height: '1em',
  },
}));
