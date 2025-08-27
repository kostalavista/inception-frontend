import { makeStyles } from 'tss-react/mui';

export const usePointsCellStyles = makeStyles<void, 'detailed'>()(
  (theme, _, classes) => ({
    root: {
      display: 'flex',
      alignItems: 'center',
      width: 'fit-content',
    },
    totems: {
      order: 0,
    },
    point: {
      order: 1,
      display: 'flex',
      position: 'relative',
      zIndex: 1,

      [`&:not(:first-of-type):not(.${classes.detailed})`]: {
        marginLeft: theme.spacing(-1),
      },

      transition: 'transform .15s ease',

      '&:hover': {
        transform: 'translateY(-2px)',
      },
    },
    detailed: {
      '&:not(:last-of-type)': {
        marginRight: theme.spacing(0.5),
      },
    },
    pointLogo: {
      width: 28,
      height: 28,
      borderRadius: '50%',
    },
    counter: {
      order: 2,
      marginLeft: theme.spacing(0.5),
      fontWeight: 500,
      fontSize: theme.typography.pxToRem(14),
    },
    pointsList: {
      display: 'grid',
      gap: theme.spacing(1),
    },
    pointRow: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
    },
  }),
);
