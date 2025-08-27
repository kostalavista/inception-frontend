import { makeStyles } from 'tss-react/mui';

export const usePoolTokenIconStyles = makeStyles()(() => ({
  root: {
    transition: 'transform .15s ease',

    '&:hover': {
      transform: 'translateY(-2px)',
    },
  },
}));
