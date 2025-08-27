import { alpha, createTheme } from '@mui/material';
import { deepmerge } from '@mui/utils';

import { baseTheme } from './baseTheme/baseTheme';
import { getMuiButton } from './baseTheme/components/button';
import { getMuiMenuItem } from './baseTheme/components/menuItem';
import { getMuiSwitch } from './baseTheme/components/switch';

const paletteTheme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#f1f5ff',
      paper: '#fff',
    },
    primary: {
      main: '#1C1B4B',
      light: '#261971',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#E4E6F8',
      contrastText: '#1C1B4B',
      light: '#E4E0FF',
    },
    text: {
      primary: '#1C1B4B',
      secondary: '#4A4A6A',
      disabled: '#4A4A6A',
    },
    divider: alpha('#1C1B4B', 0.1),
    error: {
      main: '#FD5D5D',
      light: '#FFEBEE',
    },
    success: {
      main: '#4CAF50',
      light: '#D4FF9C',
      contrastText: '#1C1B4B',
    },
    info: {
      main: '#2196F3',
      light: '#E3F2FD',
      contrastText: '#000000',
    },
    warning: {
      main: '#FF9800',
      light: '#FFF3E0',
    },
    grey: {
      100: '#F7F7FD',
      200: '#E7E7FF',
      300: '#F1F5FF',
      500: '#E4E6F8',
      600: '#ADB2BC',
      700: '#4A4A6A',
      800: '#676985',
      900: '#7F84B9',
    },
    customGrey: {
      300: '#F4F4FF',
      400: '#C3C7EF',
      500: '#E4E6F8',
      700: '#4D5178',
      850: '#40387E',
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

export const lightTheme = createTheme(deepmerge(baseTheme, theme));
