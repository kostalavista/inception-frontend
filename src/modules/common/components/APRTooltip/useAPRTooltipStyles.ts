import { tooltipClasses } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useAPRTooltipStyles = makeStyles()(theme => ({
  separatedTooltipPopper: {
    [`&[data-popper-placement*="bottom"] .${tooltipClasses.arrow}`]: {
      color: theme.palette.grey[500],
    },
  },

  separatedTooltip: {
    padding: 0,
  },

  topTitle: {
    fontSize: 'inherit',
    fontWeight: 'inherit',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: theme.spacing(2, 2.5, 1.5),
  },

  bottomTitle: {
    fontSize: 'inherit',
    fontWeight: 'inherit',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    padding: theme.spacing(1.5, 2.5, 2),
    backgroundColor: theme.palette.background.paper,
  },

  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
  },

  listItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
  },

  reward: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    color: theme.palette.grey[700],
  },

  rewardIcon: {
    height: 20,
  },

  skeleton: {
    display: 'inline-block',
  },
}));
