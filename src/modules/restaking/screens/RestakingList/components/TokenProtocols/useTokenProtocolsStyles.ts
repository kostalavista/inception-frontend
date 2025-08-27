import { makeStyles } from 'tss-react/mui';

export const useTokenProtocolsStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
  },
  icon: {
    fontSize: theme.typography.pxToRem(24),
    display: 'flex',
    alignItems: 'center',

    '&:not(:first-of-type)': {
      marginLeft: theme.spacing(-1),
    },
  },
}));
