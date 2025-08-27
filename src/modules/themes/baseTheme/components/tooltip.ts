import { Milliseconds } from '@ankr.com/utils';
import { Components, Theme } from '@mui/material';

import { getRem } from 'modules/common/utils/styles/getRem';

export const TEN_SECONDS: Milliseconds = 10 * 1000;

export const getMuiTooltip = (theme: Theme): Components['MuiTooltip'] => ({
  defaultProps: {
    arrow: true,
    enterTouchDelay: 0,
    leaveTouchDelay: TEN_SECONDS,
  },

  styleOverrides: {
    tooltip: {
      borderRadius: 8,
      padding: theme.spacing(2, 2.5),
      fontSize: getRem(14),
      fontWeight: 400,
    },
  },
});
