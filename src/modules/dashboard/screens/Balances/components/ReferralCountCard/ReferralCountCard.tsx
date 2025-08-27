import { Box, BoxProps, Chip } from '@mui/material';

import { useProviderConnect } from 'modules/auth';
import { ACTION_CACHE_TIME } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';
import { useGetReferralCountQuery } from 'modules/referral/actions/getReferralCount';
import { ReferralLink } from 'modules/referral/screens/ReferralStats/components/ReferralLink';

import { Balance } from '../Balance';
import { Card } from '../Card';
import { translation } from './translation';

export function ReferralCountCard({ sx }: Pick<BoxProps, 'sx'>): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const { address = '', isConnected } = useProviderConnect();

  const { data: referralCount, isLoading } = useGetReferralCountQuery(
    { code: address },
    {
      skip: !isConnected || !address,
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    },
  );

  return (
    <Card sx={sx} title={t(keys.title)}>
      <Box
        alignItems="center"
        display="flex"
        justifyContent="space-between"
        mb={2}
      >
        <Chip
          label={t(keys.chip)}
          sx={{
            background: t => t.palette.secondary.main,
            color: t => t.palette.secondary.contrastText,
            fontWeight: 500,
          }}
        />

        <Balance
          isLoading={isLoading}
          value={referralCount ? referralCount.toFormat() : undefined}
        />
      </Box>

      <ReferralLink onlyBox />
    </Card>
  );
}
