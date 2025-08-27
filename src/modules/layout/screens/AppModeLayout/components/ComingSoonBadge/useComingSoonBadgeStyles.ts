import { makeStyles } from 'tss-react/mui';

export const useComingSoonBadgeStyles = makeStyles()(theme => ({
  root: {
    border: `1px solid ${theme.palette.primary.main}`,
    borderRadius: 20,
    padding: theme.spacing(0.5, 1),
    textTransform: 'uppercase',
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(10),
  },
}));
