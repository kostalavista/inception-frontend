import { alpha, createTheme } from '@mui/material';
import { deepmerge } from '@mui/utils';

import { baseTheme } from './baseTheme/baseTheme';
import { getMuiButton } from './baseTheme/components/button';
import { getMuiMenuItem } from './baseTheme/components/menuItem';
import { getMuiSwitch } from './baseTheme/components/switch';

const paletteTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#1C1B4B',
      paper: '#2D2D5C',
    },
    primary: {
      main: '#FFFFFF',
      light: '#E4E0FF',
      contrastText: '#1C1B4B',
    },
    secondary: {
      main: '#7F84B9',
      contrastText: '#FFFFFF',
      light: '#261971',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#E4E6F8',
      disabled: '#7F84B9',
    },
    divider: alpha('#FFFFFF', 0.1),
    error: {
      main: '#FD5D5D',
      light: '#FFEBEE',
    },
    success: {
      main: '#4CAF50',
      light: '#E8F5E9',
      contrastText: '#1C1B4B',
    },
    info: {
      main: '#2196F3',
      light: '#E3F2FD',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#FF9800',
      light: '#FFF3E0',
    },
    grey: {
      100: '#5A5D82',
      200: '#E7E7FF',
      300: '#5A5D82',
      500: '#7F84B9',
      600: '#ADB2BC',
      700: '#E4E6F8',
      800: '#676985',
      900: '#F7F7FD',
    },
    customGrey: {
      300: '#5A5D82',
      400: '#C3C7EF',
      500: '#E4E6F8',
      700: '#E4E6F8',
      850: '#E4E6F8',
      900: '#7F84B9',
    },
    orange: {
      500: '#FF852E',
    },
  },
});

export const theme = createTheme({
  palette: { ...paletteTheme.palette },

  typography: {
    ...baseTheme.typography,
  },

  components: {
    MuiButton: getMuiButton(paletteTheme),
    MuiMenuItem: getMuiMenuItem(paletteTheme),
    MuiSwitch: getMuiSwitch(paletteTheme),
  },
});

export const darkTheme = createTheme(deepmerge(baseTheme, theme));
