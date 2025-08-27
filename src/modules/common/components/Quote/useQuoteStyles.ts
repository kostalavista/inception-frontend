import { makeStyles } from 'tss-react/mui';

export const useQuoteStyles = makeStyles<{ background: string }>()(
  (theme, { background }) => ({
    root: {
      '--width': '2px',
      display: 'grid',
      gridTemplateColumns: 'var(--width) auto',
      gap: theme.spacing(0, 1.5),

      '&:before': {
        content: `''`,
        width: 'var(--width)',

        borderRadius: 'var(--width)',
        background,
      },
    },
  }),
);
