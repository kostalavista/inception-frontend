import { makeStyles } from 'tss-react/mui';

export const useEarnMessageStyles = makeStyles()(theme => ({
  root: {
    height: 'auto',
    padding: theme.spacing(0.5, 1, 0.5, 0),
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.secondary.contrastText,
    justifyContent: 'flex-start',
    borderRadius: 20,
  },

  icon: {
    flexShrink: 0,
    '&&': {
      width: 20,
      height: 20,
    },
  },

  label: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
    whiteSpace: 'normal',
  },
}));
