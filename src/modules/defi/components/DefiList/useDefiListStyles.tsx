import { makeStyles } from 'tss-react/mui';

export const useDefiListStyles = makeStyles()(theme => ({
  root: {
    display: 'grid',
    gap: theme.spacing(1),
    maxWidth: '100%',

    [theme.breakpoints.up('md')]: {
      overflow: 'auto',
      padding: theme.spacing(0, 1),
      margin: theme.spacing(0, -1),
    },
  },
  item: {
    display: 'grid',
    gap: theme.spacing(2),
    position: 'relative',

    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: '150px 80px 80px 90px 120px 90px 150px 90px',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  },
  itemWithStat: {
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns:
        '150px 80px 80px 90px 120px 90px 70px 70px 150px 90px',
    },
  },
  header: {
    color: theme.palette.text.secondary,
    fontWeight: 500,
    padding: theme.spacing(0, 2.5, 1),

    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
  headerCell: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    fontSize: theme.typography.pxToRem(14),
  },
  listItem: {
    background: theme.palette.background.paper,
    padding: theme.spacing(1.125, 3),
    borderRadius: 20,
  },
  itemCell: {
    display: 'flex',
    alignItems: 'center',
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
    gap: theme.spacing(1),
    justifyContent: 'space-between',
  },
  itemCellCenter: {
    [theme.breakpoints.up('md')]: {
      justifyContent: 'center',
    },
  },
  itemCellLabel: {
    color: theme.palette.text.primary,
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
  button: {
    minHeight: 38,

    [theme.breakpoints.up('md')]: {
      borderRadius: 8,
    },
  },

  sortChip: {
    flexDirection: 'row-reverse',
    background: theme.palette.background.paper,

    '&, &:hover, &.Mui-focused, &:focus': {
      color: theme.palette.primary.light,
      backgroundColor: theme.palette.primary.contrastText,
    },

    '&:hover, &.Mui-focused, &:focus': {
      boxShadow:
        '0px 8px 12px 0px rgba(22, 18, 35, 0.12), 0px 0px 2px 0px rgba(22, 18, 35, 0.20)',
    },
  },

  sortChipLabel: {
    paddingLeft: theme.spacing(2),
    paddingRight: 0,
  },

  sortChipIcon: {
    '&&': {
      margin: 0,
    },
  },
}));
