import { Theme } from '@mui/material';
import { TypographyOptions } from '@mui/material/styles/createTypography';

import { FONT_SUISSE_INTL } from './fonts';

const BASE_FONT_FAMILY = `${FONT_SUISSE_INTL}, sans-serif`;

export const getTypography = (theme: Theme): TypographyOptions => ({
  fontFamily: BASE_FONT_FAMILY,
  h1: {
    fontSize: theme.typography.pxToRem(40),
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: '3.625rem',
    },
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 500,

    [theme.breakpoints.up('md')]: {
      fontSize: '2.75rem',
    },
  },
  h3: {
    fontSize: '2rem',
  },
  h4: {
    fontSize: '1.8rem',
  },
  h5: {
    fontSize: '1.5rem',
  },

  allVariants: {
    lineHeight: 'normal',
  },
});
