import { chipClasses } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useChipFilterStyles = makeStyles<
  {
    variant: 'horizontal' | 'vertical';
    size: 'medium' | 'big';
  },
  'itemChecked'
>()((theme, { variant, size }, classes) => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(2),
    alignItems: 'center',
  },
  item: {
    minWidth: 52,
    minHeight: 44,
    transition: theme.transitions.create(['box-shadow']),
    flexDirection: variant === 'horizontal' ? 'row' : 'column',
    fontSize: theme.typography.pxToRem(14),
    fontWeight: size === 'big' ? 500 : 400,
    height: size === 'big' ? 64 : 44,
    borderRadius: variant === 'horizontal' ? 20 : 8,

    '&&, &&:hover, &&.Mui-focused, &&:focus': {
      color: theme.palette.primary.light,
      backgroundColor: theme.palette.background.paper,
    },

    '&&:hover, &&.Mui-focused, &&:focus': {
      boxShadow:
        '0px 8px 12px 0px rgba(22, 18, 35, 0.12), 0px 0px 2px 0px rgba(22, 18, 35, 0.20)',
    },
  },
  itemChecked: {
    '&&, &&:hover, &&.Mui-focused, &&:focus': {
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.primary.contrastText,
    },
  },
  icon: {
    fontSize:
      size === 'big'
        ? theme.typography.pxToRem(32)
        : theme.typography.pxToRem(24),
    [`&&, .${classes.itemChecked} &&, &&.${chipClasses.icon}`]: {
      margin: variant === 'vertical' ? theme.spacing(0, 0, 1) : undefined,
    },
  },
  onlyIcon: {
    minWidth: 44,
    borderRadius: '50%',

    [`.${chipClasses.label}`]: {
      display: 'none',
    },

    [`.${chipClasses.icon}`]: {
      margin: 0,
    },
  },
}));
