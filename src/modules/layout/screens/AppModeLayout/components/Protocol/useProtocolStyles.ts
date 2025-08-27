import { makeStyles } from 'tss-react/mui';

export const useProtocolStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(0.5, 2),
    borderRadius: 46,
    display: 'flex',
    gap: theme.spacing(1.5),
    alignItems: 'center',
    minHeight: 52,
    background: 'unset',
    border: 0,
    cursor: 'pointer',
  },
  active: {
    background: theme.palette.secondary.main,
  },
}));
