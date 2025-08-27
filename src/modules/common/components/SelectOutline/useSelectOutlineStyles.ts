import { alpha, selectClasses } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

const SCROLLBAR_SIZE = 8;

export const useSelectOutlineStyles = makeStyles()(theme => ({
  root: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.secondary.main}`,
    transition: 'border-color 0.2s ease-in-out',
    height: 40,

    '&:focus': {
      outline: 'none',
    },

    '&:not(&.Mui-disabled)': {
      '&:hover, &.Mui-focused': {
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.5)}`,
      },
    },

    '&.Mui-disabled': {
      backgroundColor: theme.palette.background.paper,
      border: `1px solid ${theme.palette.secondary.main}`,
    },
  },
  select: {
    '&&': {
      [`&.${selectClasses.filled}`]: {
        fontFamily: theme.typography.fontFamily,
        padding: theme.spacing(1, 4.5, 1, 2),
        fontSize: theme.typography.pxToRem(14),

        '&:focus, &:hover': {
          backgroundColor: 'unset',
        },
      },
    },
  },
  icon: {
    width: 16,
    right: theme.spacing(2),
    top: 'calc(50% - 4px)',
    color: theme.palette.text.primary,

    '.Mui-disabled &': {
      display: 'none',
    },
  },

  menuList: {
    padding: 0,
    maxHeight: 600,
    overflow: 'auto',

    '&::-webkit-scrollbar': {
      width: `${SCROLLBAR_SIZE}px`,
    },

    '&::-webkit-scrollbar-track': {
      background: 'transparent',
    },

    '&::-webkit-scrollbar-thumb': {
      backgroundColor: theme.palette.background.default,
    },
  },
}));
