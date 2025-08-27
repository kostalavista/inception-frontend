import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';

import bgUrl from './assets/bg.png';
import bg2xUrl from './assets/bg@2x.png';

export const useFeaturedTokensCardStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(2.5, 2),
    borderRadius: 20,
    position: 'relative',

    color: theme.palette.common.white,
    backgroundImage: `url(${bgUrl})`,
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    overflow: 'hidden',

    [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
      backgroundImage: `url(${bg2xUrl})`,
    },

    [theme.breakpoints.up('md')]: {
      minHeight: 200,
      padding: theme.spacing(2, 3),
    },
  },
  container: {
    display: 'flex',
    gap: theme.spacing(3),
  },
  tokens: {
    overflow: 'hidden',
    marginTop: theme.spacing(-1),
    padding: theme.spacing(1, 0, 0.25),
  },
  token: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexShrink: 0,
    minWidth: 0,
    flex: '0 0 100%',
  },
  tokenInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    margin: theme.spacing(2, 0),
  },
  tokenIcon: {
    fontSize: theme.typography.pxToRem(28),
  },
  protocols: {
    display: 'flex',
  },
  tokenProtocolIcon: {
    fontSize: theme.typography.pxToRem(20),

    '&:not(:first-of-type)': {
      marginLeft: theme.spacing(-0.5),
    },
  },
  points: {
    display: 'flex',
    alignItems: 'center',
  },
  totems: {
    order: 0,
    marginRight: theme.spacing(1),
  },
  point: {
    order: 1,
    display: 'flex',

    '&:not(:first-of-type)': {
      marginLeft: theme.spacing(-0.5),
    },
  },
  pointLogo: {
    width: 20,
    height: 20,
  },
  aprBox: {
    marginBottom: theme.spacing(1),
    position: 'relative',
  },
  aprLabel: {
    position: 'absolute',
    fontSize: theme.typography.pxToRem(12),
    right: theme.spacing(1),
    top: theme.spacing(-1),
  },
  apr: {
    fontSize: theme.typography.pxToRem(40),
    fontWeight: 700,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(56),
    },
  },
  restakeButton: {
    minHeight: 32,
    borderRadius: 8,
  },
}));
