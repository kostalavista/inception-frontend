import { alpha, backdropClasses } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useModalStyles = makeStyles()(theme => ({
  root: {
    [`& .${backdropClasses.root}`]: {
      backgroundColor: alpha(theme.palette.secondary.main, 0.5),
    },
  },
  header: {
    display: 'flex',
    justifyContent: 'flex-end',
    padding: theme.spacing(1, 1),
  },
}));
