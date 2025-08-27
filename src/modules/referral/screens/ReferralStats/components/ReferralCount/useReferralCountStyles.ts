import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';

import backgroundUrl from './assets/background.png';
import background2xUrl from './assets/background@2x.png';

const gradient = `linear-gradient(270deg, #423980 62.21%, #241A6C 100%)`;

export const useReferralCountStyles = makeStyles()(theme => ({
  root: {
    backgroundImage: `${gradient}`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: '100%',
    borderRadius: 20,
    color: theme.palette.common.white,
    padding: theme.spacing(2.5, 3),

    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    paddingTop: 420,

    position: 'relative',
    overflow: 'hidden',

    '&:before': {
      position: 'absolute',
      content: '""',
      inset: 0,
      backgroundImage: `url(${backgroundUrl})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'top right',
      backgroundSize: 'contain',
      mixBlendMode: 'plus-lighter',
      opacity: '0.6',
      pointerEvents: 'none',

      [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
        backgroundImage: `url(${background2xUrl})`,
      },
    },

    [theme.breakpoints.up('sm')]: {
      paddingTop: theme.spacing(2.5),
      minHeight: 212,
    },
  },
}));
