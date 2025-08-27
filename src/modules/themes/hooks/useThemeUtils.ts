import {
  Breakpoint,
  PaletteMode,
  useMediaQuery,
  useTheme,
} from '@mui/material';

export const useIsXSDown = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down('xs'));
};

export const useIsSMDown = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down('sm'));
};

export const useIsMDDown = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down('md'));
};

export const useIsLGDown = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down('lg'));
};

export const useIsSMUp = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.up('sm'));
};

export const useIsMDUp = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.up('md'));
};

export const useIsLGUp = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.up('lg'));
};

export const useIsXLUp = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.up('xl'));
};

export const useIsXLDown = (): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down('xl'));
};

export const useIsDown = (value: Breakpoint | number): boolean => {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down(value));
};

export const useThemeMode = (): PaletteMode => {
  const {
    palette: { mode },
  } = useTheme();
  return mode;
};
