import { makeStyles } from 'tss-react/mui';

export const useBalanceStyles = makeStyles<{ isLight?: boolean }>()(
  (theme, { isLight }) => ({
    title: {
      display: 'inline-flex',
      alignItems: 'center',

      color: isLight
        ? theme.palette.customGrey[500]
        : theme.palette.text.secondary,
      marginBottom: theme.spacing(2),
    },

    value: {
      display: 'inline-flex',
      alignItems: 'center',

      color: 'inherit',
      fontSize: theme.typography.pxToRem(32),
      fontWeight: 500,
      lineHeight: 1.15,
    },

    icon: {
      marginRight: theme.spacing(1),
      display: 'flex',
      alignItems: 'center',

      '& > *': {
        height: '1em',
        fontSize: theme.typography.pxToRem(36),
      },
    },

    comingSoon: {
      display: 'inline-flex',
      borderRadius: 20,
      padding: theme.spacing(1, 2),
      backgroundColor: theme.palette.grey[500],
      lineHeight: 1.05,
    },
  }),
);
