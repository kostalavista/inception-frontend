import { makeStyles } from 'tss-react/mui';

export const useCloseButtonStyles = makeStyles()(theme => ({
  root: {
    fontSize: theme.typography.pxToRem(24),
    color: theme.palette.text.secondary,
  },

  icon: {
    display: 'block',
    width: '1em',
    height: '1em',
    color: 'inherit',
  },
}));
