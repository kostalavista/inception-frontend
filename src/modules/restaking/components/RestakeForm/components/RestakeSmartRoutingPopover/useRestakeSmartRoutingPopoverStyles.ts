import { makeStyles } from 'tss-react/mui';

export const useRestakeSmartRoutingPopoverStyles = makeStyles()(theme => ({
  button: {
    padding: 0,

    '&:hover': {
      background: 'transparent',
    },
  },
  text: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(12),
  },
  textBig: {
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,
  },
  paper: {
    padding: theme.spacing(1),
    borderRadius: 8,
    border: `1px solid ${theme.palette.secondary.main}`,
    width: 300,

    display: 'grid',
    gap: theme.spacing(1),
  },
  box: {
    background: theme.palette.customGrey[300],
    padding: theme.spacing(0.5, 1),
    borderRadius: 8,
  },
  input: {
    border: 'none',
    borderRadius: 20,
    background: theme.palette.background.paper,
    width: 130,
    textAlign: 'center',
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,

    '&::placeholder': {
      color: theme.palette.grey[900],
    },
  },
  autoBox: {
    padding: theme.spacing(0.25, 1.5),
    borderRadius: 20,
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(14),
    background: theme.palette.background.paper,
    transition: theme.transitions.create('background, color', {
      duration: theme.transitions.duration.shorter,
    }),
  },
  autoBoxActive: {
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },
}));
