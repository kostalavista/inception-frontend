import { makeStyles } from 'tss-react/mui';

export const useSelectWithSearchStyles = makeStyles()(theme => ({
  inputWrap: {
    padding: theme.spacing(1, 1.5, 0),
  },
  input: {
    borderRadius: 58,
    minHeight: 44,
    border: `1px solid ${theme.palette.secondary.light}`,
    background: theme.palette.background.paper,
    color: theme.palette.primary.main,
    padding: theme.spacing(0, 1.5),
    fontSize: theme.typography.pxToRem(14),
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    fontSize: theme.typography.pxToRem(14),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  icon: {
    width: 24,
    height: 24,
  },
}));
