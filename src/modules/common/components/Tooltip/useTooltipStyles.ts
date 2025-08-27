import { makeStyles } from 'tss-react/mui';

const SCROLLBAR_SIZE = 12;

export const useTooltipStyles = makeStyles<{ maxHeight?: number }>()(
  (theme, { maxHeight = '' }) => ({
    tooltip: {
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.primary,
      lineHeight: 1.4,
    },

    arrow: {
      color: theme.palette.background.paper,
    },

    lightTooltip: {
      boxShadow:
        '0px 8px 12px 0px rgba(22, 18, 35, 0.02), 0px 0px 2px 0px rgba(22, 18, 35, 0.04)',
      border: 'none',
      backgroundColor: theme.palette.grey[100],
    },

    lightArrow: {
      color: theme.palette.grey[100],
      '&:before': {
        boxShadow: '0px 0px 2px rgba(154, 161, 176, 0.3)',
      },
    },

    outlinedTooltip: {
      border: '1px solid #E2E8F3',
    },

    outlinedArrow: {
      '&:before': {
        border: '1px solid #E2E8F3',
      },
    },

    withScroll: {
      maxHeight,
      overflowY: 'auto',

      '&::-webkit-scrollbar': {
        width: `${SCROLLBAR_SIZE}px`,
        height: `${SCROLLBAR_SIZE}px`,
      },

      '&::-webkit-scrollbar-track': {
        background: 'transparent',
      },

      '&::-webkit-scrollbar-thumb': {
        backgroundColor: theme.palette.background.default,
        borderRadius: `${SCROLLBAR_SIZE}px`,
        border: `3px solid ${theme.palette.background.paper}`,
      },
    },
  }),
);
