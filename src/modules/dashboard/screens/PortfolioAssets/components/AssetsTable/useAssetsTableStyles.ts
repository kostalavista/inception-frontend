import { makeStyles } from 'tss-react/mui';

const buttonWidth = 220;

export const useAssetsTableStyles = makeStyles()(theme => ({
  root: {},

  header: {
    display: 'none',

    [theme.breakpoints.up('md')]: {
      display: 'block',
      marginBottom: theme.spacing(2.5),
      color: theme.palette.grey[700],
      fontWeight: 500,
    },
  },

  body: {
    display: 'grid',
    gap: theme.spacing(2.5),
  },

  row: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'grid',
    gap: theme.spacing(1.5, 0),

    [theme.breakpoints.up('md')]: {
      alignItems: 'center',
      gridTemplateColumns: `minmax(200px, 370px) 120px 120px 100px ${buttonWidth}px`,
      justifyContent: 'space-between',
      padding: theme.spacing(0, 2.5),
    },
  },

  rowSecond: {
    position: 'relative',

    [theme.breakpoints.down('md')]: {
      paddingLeft: theme.spacing(2),
    },

    '&:before': {
      content: '""',
      display: 'block',
      position: 'absolute',
      top: -5,
      width: 10,
      height: 30,
      border: `solid ${theme.palette.grey[200]}`,
      borderWidth: '0 0 2px 2px',

      [theme.breakpoints.up('md')]: {
        left: 42,
        top: 'auto',
        bottom: 'calc(50% - 2px)',
        height: 'calc(50% + 22px)',
        width: 8,
      },
    },
  },

  col: {
    display: 'grid',
    alignItems: 'center',
    gridTemplateColumns: '1fr auto',
    gap: theme.spacing(2),
    textAlign: 'right',

    [theme.breakpoints.up('md')]: {
      display: 'block',
      textAlign: 'left',
    },
  },

  colLeftOffset: {
    [theme.breakpoints.up('md')]: {
      paddingLeft: theme.spacing(4),
    },
  },

  colLabel: {
    textAlign: 'left',
    color: theme.palette.text.secondary,
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },

  item: {
    padding: theme.spacing(2),

    [theme.breakpoints.up('md')]: {
      display: 'flex',
      flexFlow: 'row nowrap',
      alignItems: 'center',
      padding: theme.spacing(2.5, 0),
    },
  },

  eigenItem: {
    border: '1px solid #2D2280',
  },

  itemContent: {
    display: 'grid',
    gap: theme.spacing(1.5, 0),

    [theme.breakpoints.up('md')]: {
      width: '100%',
      gap: theme.spacing(3, 0),
    },
  },

  itemActions: {
    display: 'grid',
    gap: theme.spacing(1.5, 0),
    marginTop: theme.spacing(2),

    [theme.breakpoints.up('md')]: {
      width: buttonWidth,
      marginTop: 0,
      marginLeft: (buttonWidth + 20) * -1,
    },
  },

  itemValue: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0, 1),
    fontSize: theme.typography.pxToRem(16),
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(20),
    },
  },
}));
