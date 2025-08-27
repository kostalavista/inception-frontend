import { makeStyles } from 'tss-react/mui';

export const useTotemsChipStyles = makeStyles()(theme => ({
  root: {
    height: 28,
    backgroundColor: theme.palette.grey[100],
    justifyContent: 'flex-start',
    maxWidth: 'fit-content',
  },

  boosted: {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
  },

  white: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
  },

  icon: {
    '&&': {
      width: 20,
      height: 20,
    },
  },

  label: {
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),

    '&:empty': {
      paddingRight: 0,
    },
  },

  skeleton: {
    width: 120,
    borderRadius: 16,
  },
}));
