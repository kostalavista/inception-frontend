import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useBridgeFormStyles = makeStyles()(theme => ({
  root: {
    position: 'relative',
  },

  form: {
    borderRadius: 8,
    padding: theme.spacing(2),
    background: theme.palette.background.paper,

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(2, 3),
      borderRadius: theme.spacing(0, 0, 3, 3),
    },
  },

  formTitle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    paddingBottom: theme.spacing(1.75),
    paddingLeft: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      background: theme.palette.background.paper,
      paddingBottom: theme.spacing(2),
      paddingLeft: 0,
      borderRadius: theme.spacing(3, 3, 0, 0),
      padding: theme.spacing(2, 3, 0),
    },
  },

  titleToken: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
  },

  mark: {
    position: 'absolute',
    right: 0,
    top: -16,

    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },

  inputWrap: {
    display: 'flex',
    flexDirection: 'column',
    background: theme.palette.customGrey[300],
    padding: theme.spacing(1, 2),
    borderRadius: 24,
    gap: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(1.5),
    },
  },

  inputWrapFirst: {
    marginBottom: theme.spacing(2),

    [theme.breakpoints.down('md')]: {
      marginBottom: theme.spacing(1.25),
    },
  },

  finishButton: {
    padding: 0,
    minHeight: 'unset',
    transition: theme.transitions.create('color', {
      duration: theme.transitions.duration.short,
    }),

    '&&': {
      color: theme.palette.text.primary,

      '&:hover': {
        color: theme.palette.text.secondary,
        background: 'unset',
      },
    },
  },

  txInfo: {
    margin: theme.spacing(1.25, 0),

    [theme.breakpoints.up('md')]: {
      margin: theme.spacing(2, 0),
    },
  },

  buttons: {
    display: 'flex',
    gap: theme.spacing(2),
  },
  successButton: {
    '&&': {
      background: theme.palette.grey[100],
      color: alpha(theme.palette.primary.main, 0.5),
    },
  },
}));
