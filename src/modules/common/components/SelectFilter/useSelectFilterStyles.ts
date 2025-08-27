import { makeStyles } from 'tss-react/mui';

export const useSelectFilterStyles = makeStyles()(theme => ({
  select: {
    width: '100%',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    lineHeight: 1,
    minHeight: 48,
    padding: theme.spacing(1.5),
  },
  button: {
    fontSize: 16,
    padding: 0,
    color: theme.palette.grey[700],
    fontWeight: 400,

    '&:hover': {
      color: theme.palette.text.primary,
      background: 'unset',
    },
  },
  skeleton: {
    width: '100%',
    height: 46,
    borderRadius: 100,

    [theme.breakpoints.up('md')]: {
      width: 150,
    },
  },
  paper: {
    minWidth: 260,
  },
}));
