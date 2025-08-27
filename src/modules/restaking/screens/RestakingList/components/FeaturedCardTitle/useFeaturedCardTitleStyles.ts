import { chipClasses } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useFeaturedCardTitleStyles = makeStyles()(theme => ({
  root: {
    backgroundColor: theme.palette.secondary.light,
    color: theme.palette.secondary.contrastText,
    width: 'fit-content',
    minHeight: 44,
    borderRadius: 75,
    position: 'relative',
    zIndex: 1,
    fontSize: 16,

    [`.${chipClasses.icon}`]: {
      marginLeft: theme.spacing(1),
    },
  },
}));
