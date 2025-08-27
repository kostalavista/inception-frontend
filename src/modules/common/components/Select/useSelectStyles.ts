import { makeStyles } from 'tss-react/mui';

export const useSelectStyles = makeStyles()(theme => ({
  root: {
    backgroundColor: theme.palette.background.paper,
    borderRadius: 100,
    transition: theme.transitions.create(['box-shadow']),

    '&:hover, &.Mui-focused, &:focus': {
      backgroundColor: theme.palette.background.paper,
      boxShadow:
        '0px 8px 12px 0px rgba(22, 18, 35, 0.12), 0px 0px 2px 0px rgba(22, 18, 35, 0.20)',
    },
  },

  select: {
    '&&': {
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(0, 2),
      borderRadius: 'inherit',
      minHeight: 46,
    },

    '&&&': {
      paddingRight: theme.spacing(7),
    },

    '&:focus': {
      borderRadius: 'inherit',
      background: 'none',
    },
  },

  icon: {
    width: 32,
    height: 32,
    right: theme.spacing(2),
    top: 'calc(50% - 16px)',
    color: theme.palette.primary.main,
  },

  menuPaper: {
    marginTop: theme.spacing(1),
    boxShadow:
      '0px 8px 12px 0px rgba(22, 18, 35, 0.12), 0px 0px 2px 0px rgba(22, 18, 35, 0.20)',
  },

  menuList: {
    padding: 0,
    maxHeight: '50vh',

    [theme.breakpoints.up('md')]: {
      maxHeight: 'unset',
    },
  },
}));
