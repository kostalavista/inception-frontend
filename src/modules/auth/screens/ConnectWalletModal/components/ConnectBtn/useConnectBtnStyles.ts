import { makeStyles } from 'tss-react/mui';

import { getRem } from 'modules/common/utils/styles/getRem';

export const useConnectBtnStyles = makeStyles()(theme => ({
  root: {
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    gap: theme.spacing(2),

    border: `1px solid ${theme.palette.grey[500]}`,
    fontSize: getRem(18),
    textAlign: 'left',
    transition: 'background 0.2s, border-color 0.2s',

    [theme.breakpoints.up('md')]: {
      height: 70,
      borderRadius: 24,
    },

    '&:hover': {
      background: theme.palette.grey[500],
      borderColor: theme.palette.grey[500],
    },
  },

  withInstall: {
    gridTemplateColumns: 'auto 1fr auto',
  },

  install: {
    color: theme.palette.info.main,
  },

  icon: {
    display: 'flex',
    fontSize: getRem(44),
  },

  iconDisabled: {
    filter: 'grayscale(100%)',
    opacity: 0.5,
  },
}));
