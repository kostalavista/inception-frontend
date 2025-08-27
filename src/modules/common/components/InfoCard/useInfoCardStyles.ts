import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';

import bgUrl from './assets/bg.png';
import scalesUrl from './assets/scales.png';
import scales2xUrl from './assets/scales@2x.png';

export const useInfoCardStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2.5, 2),
    borderRadius: 20,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,

    [theme.breakpoints.up('md')]: {
      minHeight: 180,
      padding: theme.spacing(2.5, 4),
    },
  },

  withBackground: {
    color: theme.palette.common.white,
    backgroundImage: `url(${bgUrl})`,
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',

    position: 'relative',
    overflow: 'hidden',

    '&:before': {
      position: 'absolute',
      content: '""',
      inset: 0,
      backgroundImage: `url(${scalesUrl})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundSize: '100%',
      mixBlendMode: 'plus-lighter',
      opacity: '0.6',
      pointerEvents: 'none',

      [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
        backgroundImage: `url(${scales2xUrl})`,
      },
    },
  },

  title: {
    display: 'flex',
    alignItems: 'center',
    color: 'inherit',
  },

  value: {
    color: 'inherit',
    fontSize: theme.typography.pxToRem(32),
    fontWeight: 500,
    lineHeight: 1.15,
  },

  description: {
    marginTop: 'auto',
    color: theme.palette.grey[700],
  },

  descriptionLight: {
    color: theme.palette.common.white,
  },

  comingSoon: {
    display: 'inline-flex',
    borderRadius: 20,
    padding: theme.spacing(1, 2),
    backgroundColor: theme.palette.grey[500],
    lineHeight: 1.05,
  },
}));
