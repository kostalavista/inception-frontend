import { makeStyles } from 'tss-react/mui';

export const useDefaultHeaderStyles = makeStyles()(theme => ({
  connectBtn: {
    borderRadius: 50,
    minWidth: 180,
    padding: theme.spacing(1.5, 2),
  },
}));
