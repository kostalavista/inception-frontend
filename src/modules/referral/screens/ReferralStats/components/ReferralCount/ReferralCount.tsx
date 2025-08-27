import { Box, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useReferralCountStyles } from './useReferralCountStyles';

interface IReferralCountProps {
  count: BigNumber;
}

export function ReferralCount({ count }: IReferralCountProps): JSX.Element {
  const { classes } = useReferralCountStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Box className={classes.root}>
      <Typography>{t(keys.title)}</Typography>

      <Typography component="div" fontWeight={500} variant="h3">
        {t(keys.count, { count: count.toString() })}
      </Typography>
    </Box>
  );
}
