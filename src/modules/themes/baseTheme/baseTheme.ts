import { createTheme } from '@mui/material';

import { getMuiBackdrop } from './components/backdrop';
import { getMuiButton } from './components/button';
import { getMuiButtonBase } from './components/buttonBase';
import { getMuiContainer } from './components/container';
import { getMuiDialogContent } from './components/dialogContent';
import { getMuiDrawer } from './components/drawer';
import { FONTS } from './components/fonts';
import { getMuiMenuItem } from './components/menuItem';
import { getMuiPaper } from './components/paper';
import { getMuiRadio } from './components/radio';
import { getMuiSlider } from './components/slider';
import { getMuiSwitch } from './components/switch';
import { getMuiTooltip } from './components/tooltip';
import { getTypography } from './components/typography';

const theme = createTheme();

export const baseTheme = createTheme({
  typography: getTypography(theme),
  components: {
    MuiCssBaseline: {
      styleOverrides: FONTS,
    },

    MuiTypography: {
      defaultProps: {
        letterSpacing: '-0.01em',
      },
    },

    MuiContainer: getMuiContainer(theme),

    MuiButtonBase: getMuiButtonBase(),

    MuiButton: getMuiButton(theme),

    MuiDrawer: getMuiDrawer(theme),

    MuiPaper: getMuiPaper(),

    MuiDialogContent: getMuiDialogContent(),

    MuiTooltip: getMuiTooltip(theme),

    MuiSlider: getMuiSlider(theme),

    MuiRadio: getMuiRadio(theme),

    MuiMenuItem: getMuiMenuItem(theme),

    MuiSwitch: getMuiSwitch(theme),

    MuiBackdrop: getMuiBackdrop(),
  },
});
