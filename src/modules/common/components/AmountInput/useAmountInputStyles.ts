import { darken } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useAmountInputStyles = makeStyles()(theme => ({
  root: {},

  labelBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(1.5),
  },

  label: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(18),
  },

  balance: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(13),
  },

  balanceSkeleton: {
    display: 'inline-block',
    marginRight: theme.spacing(1),
  },

  inputBox: {
    position: 'relative',
  },

  input: {
    height: 68,
    padding: theme.spacing(1, 12, 1, 2.5),
    backgroundColor: theme.palette.grey[100],
    fontSize: theme.typography.pxToRem(18),
    fontWeight: 500,
    borderRadius: 12,
    borderColor: theme.palette.grey[100],
  },

  inputError: {
    borderColor: theme.palette.error.main,

    '&:focus, &:hover': {
      borderColor: theme.palette.error.main,
    },
  },

  afterBox: {
    position: 'absolute',
    right: theme.spacing(2.5),
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    gap: theme.spacing(1.5),
    alignItems: 'center',
  },

  maxButton: {
    height: 24,
    padding: theme.spacing(0, 0.5),
    backgroundColor: theme.palette.primary.main,
    borderRadius: 8,
    textTransform: 'uppercase',
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    fontFamily: theme.typography.fontFamily,
    color: theme.palette.primary.contrastText,

    '&:disabled': {
      opacity: 0.6,
    },

    '&:active': {
      transform: 'translateY(1px))',
    },

    '&:hover': {
      backgroundColor: darken(theme.palette.background.paper, 0.02),
    },

  },
}));
