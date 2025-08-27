import { Box, Paper, Typography } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { ReferralSorting } from './components/ReferralSorting';
import { ReferralTable } from './components/ReferralTable';
import { translation } from './translation';
import { useMyReferralsStyles } from './useMyReferralsStyles';

export function MyReferrals(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useMyReferralsStyles();

  return (
    <Paper className={classes.root}>
      <Typography component="h2" variant="h1">
        {t(keys.title)}
      </Typography>

      <Box sx={{ display: { md: 'none' } }}>
        <ReferralSorting />
      </Box>

      <ReferralTable />
    </Paper>
  );
}
