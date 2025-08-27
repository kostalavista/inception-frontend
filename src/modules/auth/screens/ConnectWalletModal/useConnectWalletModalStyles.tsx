import { makeStyles } from 'tss-react/mui';

export const useConnectWalletModalStyles = makeStyles()(theme => ({
  buttons: {
    display: 'grid',
    gap: theme.spacing(2),

    '> *': {
      order: -1,
    },

    '& > *:has([data-install="true"]), & > [data-install="true"]': {
      order: 1,
    },
  },
}));
