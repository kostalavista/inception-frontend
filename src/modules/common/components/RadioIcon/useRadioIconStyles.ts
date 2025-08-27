import { makeStyles } from 'tss-react/mui';

export const useRadioIconStyles = makeStyles()(theme => ({
  root: {
    width: 20,
    height: 20,
    border: `2px solid ${theme.palette.text.secondary}`,
    borderRadius: '50%',
    transition: 'border 0.15s ease',
  },

  checked: {
    border: `2px solid ${theme.palette.primary.main}`,

    '&:before': {
      content: '""',
      display: 'block',
      width: 12,
      height: 12,
      borderRadius: '50%',
      backgroundColor: 'currentColor',
      margin: theme.spacing(0.25),
    },
  },
}));
