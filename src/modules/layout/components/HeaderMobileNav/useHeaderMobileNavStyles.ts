import { keyframes } from 'tss-react';
import { makeStyles } from 'tss-react/mui';

const fadeInUp = keyframes`
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeInLeft = keyframes`
  0% {
    opacity: 0;
    transform: translateX(-10px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
`;

const zoomIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

export const useHeaderMobileNavStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
    padding: theme.spacing(1.5, 2, 2),
    width: '100vw',
    flexGrow: 1,

    [theme.breakpoints.up('sm')]: {
      width: 320,
      gap: theme.spacing(2),
    },
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    paddingBottom: theme.spacing(1.5),

    [theme.breakpoints.up('sm')]: {
      padding: 0,
    },
  },

  logo: {
    height: 35,
    animation: [
      zoomIn,
      `${theme.transitions.duration.short}ms`,
      'ease',
      `${theme.transitions.duration.short}ms`,
      'both',
    ].join(' '),

    [theme.breakpoints.up('sm')]: {
      display: 'none',
    },
  },

  closeBtn: {
    color: theme.palette.text.primary,
    marginLeft: 'auto',
  },

  list: {
    padding: 0,
    margin: 0,
  },

  item: {
    listStyle: 'none',
    marginBottom: theme.spacing(1),

    animation: [
      fadeInLeft,
      `${theme.transitions.duration.short}ms`,
      'ease',
      'both',
    ].join(' '),
  },

  link: {
    display: 'flex',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1, 0),
    color: theme.palette.text.disabled,
    textDecoration: 'none',
    transition: 'background 0.2s',
    borderRadius: 8,

    '&:hover': {
      color: theme.palette.primary.main,
    },
  },

  linkActive: {
    color: theme.palette.primary.main,
  },

  linkIcon: {
    width: 22,
    height: 22,
  },

  connectSlot: {
    marginTop: 'auto',
    display: 'grid',
    gap: theme.spacing(1.5),

    animation: [
      fadeInUp,
      `${theme.transitions.duration.enteringScreen}ms`,
      'ease',
      '500ms',
      'both',
    ].join(' '),

    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
}));
