import { makeStyles } from 'tss-react/mui';

import { getRem } from 'modules/common/utils/styles/getRem';

export const useNotificationStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(2, 2.25),
    background: theme.palette.background.paper,
    color: theme.palette.common.white,
    borderRadius: 16,
    wordBreak: 'break-word',
  },

  error: {
    background: theme.palette.error.main,
    color: theme.palette.error.contrastText,
  },

  info: {
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },

  warning: {
    background: theme.palette.warning.main,
    color: theme.palette.warning.contrastText,
  },

  success: {
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },

  header: {
    margin: -1,
    color: theme.palette.text.primary,
  },

  text: {
    fontSize: getRem(14),
    fontWeight: 400,
  },

  icon: {
    display: 'block',
    width: '1em',
    height: '1em',
    fontSize: getRem(20),

    color: 'inherit',
  },
}));
