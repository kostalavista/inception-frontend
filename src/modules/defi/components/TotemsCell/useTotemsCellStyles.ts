import { makeStyles } from 'tss-react/mui';

export const useTotemsCellStyles = makeStyles()(theme => ({
  root: {
    height: 28,
    backgroundColor: theme.palette.grey[100],
  },

  skeleton: {
    width: 120,
    borderRadius: 16,
  },
}));
