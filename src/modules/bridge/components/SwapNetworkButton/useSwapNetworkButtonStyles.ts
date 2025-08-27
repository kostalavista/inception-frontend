import { makeStyles } from 'tss-react/mui';

export const useSwapNetworkButtonStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(4, 0, 0),
    color: theme.palette.info.contrastText,

    [theme.breakpoints.down('md')]: {
      padding: 0,

      '&&': {
        transform: 'rotate(90deg)',
      },
    },
  },
}));
