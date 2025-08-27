import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import { HIGH_DPR_MEDIA_QUERY } from 'modules/common/const';
import { getContainerQuery } from 'modules/common/utils/styles/getContainerQuery';

import backgroundUrl from './assets/background.png';
import background2xUrl from './assets/background@2x.png';

const balanceContainerName = 'eigen-claim-balance';

const gradient = 'linear-gradient(270deg, #E4E6F8 23.38%, #CACFFA 87.9%)';

export const useEigenClaimBannerStyles = makeStyles()(theme => ({
  root: {
    padding: theme.spacing(2),
    borderRadius: 20,
    display: 'grid',
    alignItems: 'center',
    gap: theme.spacing(3),
    marginBottom: theme.spacing(5),
    position: 'relative',

    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right center',
    backgroundSize: 'contain',
    backgroundImage: gradient,

    ':has(> div:only-child)': {
      gridTemplateColumns: '1fr',

      [theme.breakpoints.up('lg')]: {
        backgroundImage: `url(${backgroundUrl}), ${gradient}`,

        [`@media ${HIGH_DPR_MEDIA_QUERY}`]: {
          backgroundImage: `url(${background2xUrl}), ${gradient}`,
        },
      },
    },

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(10),
      padding: theme.spacing(3.5),
    },

    [theme.breakpoints.up('lg')]: {
      gridTemplateColumns: '1fr auto 1fr',
    },
  },
  balanceBox: {
    display: 'flex',
    flexDirection: 'column',
    containerType: 'inline-size',
    gap: theme.spacing(2),
    containerName: balanceContainerName,

    [getContainerQuery(balanceContainerName, 800)]: {
      gap: theme.spacing(14),
    },

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing(7),
    },

    [theme.breakpoints.up('lg')]: {
      justifyContent: 'center',

      '&:only-child': {
        justifyContent: 'flex-start',
      },
    },
  },
  claimBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing(7),
      justifyContent: 'space-between',
    },

    [theme.breakpoints.up('lg')]: {
      justifyContent: 'center',
    },
  },
  claimBalanceBox: {
    display: 'flex',
    padding: theme.spacing(1.5, 3),
    borderRadius: 16,
    border: '1px solid',
    borderColor: theme.palette.secondary.main,
    gap: theme.spacing(2.5),
    alignItems: 'center',
  },
  infoBox: {
    display: 'flex',
    gap: theme.spacing(1),
    alignItems: 'center',

    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(1.5),
    },
  },

  tokenNameBox: {
    [getContainerQuery(balanceContainerName, 1100)]: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(2),
    },
  },

  iconBox: {
    position: 'relative',
  },

  icon: {
    display: 'flex',
    fontSize: theme.typography.pxToRem(40),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(48),
    },

    [getContainerQuery(balanceContainerName, 1100)]: {
      fontSize: theme.typography.pxToRem(64),
    },

    '& svg': {
      height: '1em',
    },
  },

  chainIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    fontSize: theme.typography.pxToRem(16),

    [getContainerQuery(balanceContainerName, 1100)]: {
      top: -2,
      right: -2,

      fontSize: theme.typography.pxToRem(20),
    },
  },

  fullTitle: {
    fontSize: theme.typography.pxToRem(16),
    fontWeight: 500,
    color: theme.palette.text.primary,

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(24),
    },

    [getContainerQuery(balanceContainerName, 1100)]: {
      fontSize: theme.typography.pxToRem(40),
    },
  },

  network: {
    marginTop: theme.spacing(0.5),
    color: alpha(theme.palette.text.primary, 0.7),
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,

    [getContainerQuery(balanceContainerName, 1100)]: {
      fontSize: theme.typography.pxToRem(24),
    },
  },

  balanceValue: {
    color: theme.palette.text.primary,

    [getContainerQuery(balanceContainerName, 1100)]: {
      minWidth: 120,
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(2),
    },
  },

  balanceUsdValue: {
    color: alpha(theme.palette.text.primary, 0.7),
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 500,

    [getContainerQuery(balanceContainerName, 1100)]: {
      fontSize: theme.typography.pxToRem(24),
    },
  },

  restakeButton: {
    fontSize: theme.typography.pxToRem(18),
    gap: theme.spacing(0.5),

    [getContainerQuery(balanceContainerName, 600)]: {
      minWidth: 200,
    },
  },

  divider: {
    background: '#7E82A3',
    height: 1,
    width: '100%',

    [theme.breakpoints.up('lg')]: {
      width: 1,
      height: '100%',
    },
  },

  skeleton: {
    borderRadius: 20,
    marginBottom: theme.spacing(5),

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(10),
    },
  },
  comingSoon: {
    height: 25,
    fontWeight: theme.typography.pxToRem(15),
    background: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
  },
}));
