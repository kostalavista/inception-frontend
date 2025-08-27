import { makeStyles } from 'tss-react/mui';

export const useSortButtonStyles = makeStyles()(theme => ({
  root: {
    transition: theme.transitions.create(['box-shadow']),

    '&:hover, &.Mui-focused, &:focus': {
      backgroundColor: theme.palette.background.paper,
      boxShadow:
        '0px 8px 12px 0px rgba(22, 18, 35, 0.12), 0px 0px 2px 0px rgba(22, 18, 35, 0.20)',
    },
  },
}));
