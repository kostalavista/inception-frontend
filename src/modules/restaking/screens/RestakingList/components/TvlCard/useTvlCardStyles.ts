import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';

import bgUrl from './assets/bg.png';
import bg2xUrl from './assets/bg@2x.png';
import scalesUrl from './assets/scales.png';
import scales2xUrl from './assets/scales@2x.png';

export const useTvlCardStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2.5, 2),
    borderRadius: 20,

    color: theme.palette.common.white,
    backgroundImage: `url(${bgUrl})`,
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',

    position: 'relative',
    overflow: 'hidden',

    [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
      backgroundImage: `url(${bg2xUrl})`,
    },

    '&:before': {
      position: 'absolute',
      content: '""',
      inset: 0,
      backgroundImage: `url(${scalesUrl})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundSize: 'cover',
      mixBlendMode: 'plus-lighter',
      pointerEvents: 'none',

      [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
        backgroundImage: `url(${scales2xUrl})`,
      },
    },

    [theme.breakpoints.up('md')]: {
      minHeight: 200,
      padding: theme.spacing(2, 3),
    },
  },

  value: {
    color: 'inherit',
    fontSize: theme.typography.pxToRem(40),
    fontWeight: 700,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(56),
    },
  },

  description: {
    marginTop: 'auto',
    color: theme.palette.common.white,
  },
}));
