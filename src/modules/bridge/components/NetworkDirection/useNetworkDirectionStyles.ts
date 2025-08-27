import { makeStyles } from 'tss-react/mui';

export const useNetworkDirectionStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1),

    [theme.breakpoints.down('md')]: {
      width: '100%',
    },
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.25),
    maxWidth: 'calc(50% - 20px)',
  },
  text: {
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },
}));
