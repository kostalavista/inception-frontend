import { makeStyles } from 'tss-react/mui';

export const useTokenListStyles = makeStyles()(theme => ({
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
      gridTemplateColumns:
        '130px 130px 148px 100px 160px 70px 70px 130px 100px',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  },
  header: {
    color: theme.palette.text.secondary,
    fontWeight: 500,
    padding: theme.spacing(0, 2.5, 1),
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
  tokenIcon: {
    fontSize: 24,
  },
  tokenIconBig: {
    fontSize: 48,
  },
  button: {
    minHeight: 38,

    [theme.breakpoints.up('md')]: {
      borderRadius: 8,
    },
  },
  mark: {
    position: 'absolute',
    right: 22,
    top: -8,

    [theme.breakpoints.up('md')]: {
      left: -6,
      top: -2,
      fontSize: theme.typography.pxToRem(22),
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
