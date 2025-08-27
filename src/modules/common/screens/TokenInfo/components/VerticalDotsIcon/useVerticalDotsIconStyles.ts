import { makeStyles } from 'tss-react/mui';

const dotStyle = {
  width: 4,
  height: 4,
  borderRadius: '50%',
  backgroundColor: 'currentColor',
};

export const useVerticalDotsIconStyles = makeStyles()(theme => ({
  dotsIcon: {
    width: '1em',
    height: '1em',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.25),
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.text.primary,

    '&:before, &:after, & > i': {
      content: '""',
      display: 'block',
      ...dotStyle,
    },
  },
}));
