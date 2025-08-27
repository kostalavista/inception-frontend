import { makeStyles } from 'tss-react/mui';

export const useFeaturedCardPaginationStyles = makeStyles()(theme => ({
  root: {
    position: 'absolute',
    bottom: theme.spacing(1.5),
    left: 0,
    right: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(0.5),
  },
  item: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: theme.palette.grey[700],
    cursor: 'pointer',
    transition: theme.transitions.create('background'),
  },
  itemActive: {
    background: theme.palette.secondary.light,
  },
}));
