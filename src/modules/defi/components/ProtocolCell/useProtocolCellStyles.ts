import { makeStyles } from 'tss-react/mui';

export const useProtocolCellStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    textAlign: 'right',

    [theme.breakpoints.up('md')]: {
      textAlign: 'left',
    },
  },

  img: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    objectFit: 'cover',
    objectPosition: 'center',
  },
}));
