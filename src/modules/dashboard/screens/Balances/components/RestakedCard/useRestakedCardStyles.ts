import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';
import { getContainerQuery } from 'modules/common/utils/styles/getContainerQuery';
import dominoUrl from 'modules/dashboard/assets/domino.png';
import domino2xUrl from 'modules/dashboard/assets/domino@2x.png';

const BG_COLOR = '#423980';
const gradient = `linear-gradient(90deg, rgba(36, 26, 108, 0) 9%, rgba(36, 26, 108, 0.2) 42%)`;
const containerName = 'balace-card';

export const useRestakedCardStyles = makeStyles()(theme => ({
  root: {
    containerName,
    containerType: 'inline-size',

    color: theme.palette.common.white,
    display: 'grid',
    gap: theme.spacing(4.5, 2),

    backgroundColor: BG_COLOR,
    backgroundImage: `${gradient}`,
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '100%',

    position: 'relative',
    overflow: 'hidden',

    '&:before': {
      position: 'absolute',
      content: '""',
      inset: 0,
      backgroundImage: `url(${dominoUrl})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'top left',
      backgroundSize: '100%',
      mixBlendMode: 'plus-lighter',
      opacity: '0.6',
      pointerEvents: 'none',

      [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
        backgroundImage: `url(${domino2xUrl})`,
      },
    },

    [theme.breakpoints.up('sm')]: {
      backgroundPosition: 'center, center right',
    },

    [theme.breakpoints.up('md')]: {
      backgroundPosition: 'center, center',
    },
  },

  restakedBalance: {
    [getContainerQuery(containerName, 410)]: {
      gridColumnStart: 1,
      gridColumnEnd: 2,
    },
  },

  walletBalance: {
    [getContainerQuery(containerName, 410)]: {
      gridColumnStart: 2,
      gridColumnEnd: 3,
      textAlign: 'right',
    },
  },

  metric: {
    display: 'flex',
    alignItems: 'center',
  },

  metricTitle: {
    fontSize: theme.typography.pxToRem(15),
    color: theme.palette.secondary.main,
  },

  metricValue: {
    margin: theme.spacing(0, 0.5, 0, 1.5),
  },

  ratio: {
    [getContainerQuery(containerName, 410)]: {
      gridColumnStart: 1,
      gridColumnEnd: 3,
      marginTop: 'auto',
    },
  },

  tokenLink: {
    '&:not(:first-of-type)': {
      marginLeft: theme.spacing(-1),
      position: 'relative',
      zIndex: 1,
    },
  },

  tokenIcon: {
    transition: 'transform .15s ease',
    fontSize: theme.typography.pxToRem(32),

    '&:hover': {
      transform: 'translateY(-2px)',
    },
  },
}));
