import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useCodeInputStyles = makeStyles<void, 'button'>()(
  (theme, _, classes) => ({
    root: {
      padding: theme.spacing(1, 2),
      background: 'linear-gradient(to bottom, #6C56A6, #E5A79F)',
      borderRadius: 16,
      display: 'flex',
      gap: theme.spacing(1.5),
      position: 'relative',
      width: 'fit-content',
      margin: 'auto',

      [theme.breakpoints.up('md')]: {
        borderRadius: 24,
        gap: theme.spacing(2.5),
        padding: theme.spacing(3, 6),
      },
    },
    invalid: {
      outline: `2px solid ${theme.palette.error.main}`,
    },
    error: {
      position: 'absolute',
      top: theme.spacing(-2.5),
      left: 0,
      color: theme.palette.error.main,
      textTransform: 'capitalize',
      fontSize: theme.typography.pxToRem(12),

      [theme.breakpoints.up('md')]: {
        top: theme.spacing(-3.5),
        fontSize: theme.typography.pxToRem(16),
      },
    },
    inputBox: {
      display: 'flex',
      gap: theme.spacing(1.5),
      flexGrow: 1,

      [theme.breakpoints.up('md')]: {
        gap: theme.spacing(2.5),
      },
    },
    slot: {
      background: '#E5E7F2',
      borderRadius: 8,
      width: 30,
      height: 50,
      fontSize: theme.typography.pxToRem(24),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing(2),
      color: theme.palette.common.black,

      [theme.breakpoints.up('sm')]: {
        width: 60,
        height: 96,
        borderRadius: 16,
        fontSize: theme.typography.pxToRem(48),
      },

      [theme.breakpoints.up('md')]: {
        width: 90,
        height: 120,
        borderRadius: 24,
        fontSize: theme.typography.pxToRem(64),
      },
    },
    slotCaret: {
      width: '66%',
      height: 6,
      background: theme.palette.common.white,
      alignSelf: 'flex-end',
    },
    slotCaretActive: {
      background: theme.palette.orange[500],
    },
    button: {
      width: 27,
      height: 52,
      padding: 1,
      borderRadius: 4,
      border: 0,
      cursor: 'pointer',
      color: theme.palette.common.white,
      position: 'relative',
      background:
        'conic-gradient(from 179.78deg at 50% 50%, rgba(255, 255, 255, 0.07) -54.98deg, #B04D07 52.13deg, rgba(255, 255, 255, 0.04) 125.06deg, #FFFFFF 235.09deg, rgba(255, 255, 255, 0.07) 305.02deg, #B04D07 412.13deg)',

      '&:disabled': {
        cursor: 'not-allowed',
        background: alpha(theme.palette.common.white, 0.2),
      },

      [theme.breakpoints.up('sm')]: {
        width: 50,
        height: 98,
        borderRadius: 8,
      },

      [theme.breakpoints.up('md')]: {
        width: 62,
        height: 122,
      },
    },
    buttonContent: {
      background: 'linear-gradient(to right, #EF7A2A, #F19E32, #EE7429)',
      borderRadius: 'inherit',
      display: 'flex',
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',

      [`.${classes.button}:disabled &`]: {
        background: 'none',
      },
    },
  }),
);
