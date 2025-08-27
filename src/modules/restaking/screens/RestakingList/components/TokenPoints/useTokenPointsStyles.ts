import { makeStyles } from 'tss-react/mui';

export const useTokenPointsStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  totems: {
    order: 0,
    marginRight: theme.spacing(2),
  },
  point: {
    order: 1,
    display: 'flex',

    '&:not(:first-of-type)': {
      marginLeft: theme.spacing(-1),
    },
  },
  pointLogo: {
    width: 24,
    height: 24,
  },
}));
