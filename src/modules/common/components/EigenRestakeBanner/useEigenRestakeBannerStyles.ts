import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';

import backgroundUrl from './assets/background.png';
import background2xUrl from './assets/background@2x.png';

export const useEigenRestakeBannerStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(3.5),
    borderRadius: 20,
    backgroundColor: theme.palette.secondary.main,
    backgroundImage: `url(${backgroundUrl})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right center',
    backgroundSize: 'contain',
    minHeight: 120,
    marginBottom: theme.spacing(5),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    justifyContent: 'space-between',
    color: theme.palette.secondary.contrastText,

    [theme.breakpoints.down('md')]: {
      display: 'none',
    },

    [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
      backgroundImage: `url(${background2xUrl})`,
    },
  },

  chip: {
    height: 36,
    backgroundColor: theme.palette.background.paper,
  },

  chipIcon: {
    '&&': {
      width: 24,
      height: 24,
    },
  },

  chipLabel: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(20),
  },

  tokenIcon: {
    fontSize: theme.typography.pxToRem(64),
  },

  chainIcon: {
    position: 'absolute',
    top: -2,
    right: -2,
    fontSize: theme.typography.pxToRem(20),
  },

  chainText: {
    color: alpha(theme.palette.primary.main, 0.7),
  },
}));
