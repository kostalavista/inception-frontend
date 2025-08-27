import { makeStyles } from 'tss-react/mui';

export const useLayoutStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    minWidth: 360,
    background: theme.palette.background.default,
    fontFamily: theme.typography.fontFamily,
  },

  main: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
  },
}));
