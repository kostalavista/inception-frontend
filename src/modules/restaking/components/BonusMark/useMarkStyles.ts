import { makeStyles } from 'tss-react/mui';

export const useMarkStyles = makeStyles()(theme => ({
  container: {
    cursor: 'pointer',
    '--svg-primary-color':
      theme.palette.mode === 'light'
        ? theme.palette.primary.light
        : theme.palette.primary.main,
    '--svg-secondary-color':
      theme.palette.mode === 'light'
        ? theme.palette.primary.contrastText
        : theme.palette.secondary.light,
    fontSize: theme.typography.pxToRem(44),
    width: 'fit-content',
  },
}));
