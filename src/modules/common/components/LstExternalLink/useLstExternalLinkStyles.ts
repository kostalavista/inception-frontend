import { makeStyles } from 'tss-react/mui';

export const useLstExternalLinkStyles = makeStyles()(theme => ({
  root: {
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    fontSize: theme.typography.pxToRem(12),
    color: theme.palette.text.secondary,
  },
  icon: {
    color: theme.palette.text.secondary,
    width: 13,
    height: 13,
  },
}));
