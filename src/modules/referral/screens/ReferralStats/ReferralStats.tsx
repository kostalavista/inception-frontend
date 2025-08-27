import { Box, Paper, Typography } from '@mui/material';

import { useProviderConnect } from 'modules/auth';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';
import { useGetReferralCountQuery } from 'modules/referral/actions/getReferralCount';
import { useReferralTotalPoints } from 'modules/referral/hooks/useReferralTotalPoints';

import { EarnMessage } from './components/EarnMessage';
import { ReferralCount } from './components/ReferralCount';
import { ReferralLink } from './components/ReferralLink';
import { ShareLinks } from './components/ShareLinks';
import { TotalRewards } from './components/TotalRewards';
import { translation } from './translation';
import { useReferralStatsStyles } from './useReferralStatsStyles';

export function ReferralStats(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes, cx } = useReferralStatsStyles();
  const { address = '', isConnected } = useProviderConnect();

  const { data: referralCount = ZERO } = useGetReferralCountQuery(
    { code: address },
    {
      skip: !isConnected || !address,
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    },
  );

  const { data: totalRewards } = useReferralTotalPoints();

  return (
    <Paper className={classes.root}>
      <Typography component="h2" marginBottom={{ xs: 4, lg: 7.5 }} variant="h1">
        {t(keys.title)}
      </Typography>

      <Box
        className={cx(classes.bodyGrid, {
          [classes.bodyGridWithSocial]: isConnected,
        })}
      >
        <Box className={classes.statsGrid}>
          <ReferralCount count={referralCount} />

          <TotalRewards count={totalRewards} />
        </Box>

        {isConnected && (
          <Box display="flex" flexDirection="column" gap={2.5}>
            <ReferralLink />

            <EarnMessage />

            <ShareLinks mt="auto" />
          </Box>
        )}
      </Box>
    </Paper>
  );
}
