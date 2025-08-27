import { useMemo } from 'react';
import { Box, BoxProps, Chip } from '@mui/material';

import { ReactComponent as InceptionWhiteLogo } from 'assets/icons/inception-white-logo.svg';
import { useProviderConnect } from 'modules/auth';
import { Tooltip } from 'modules/common/components/Tooltip';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { VerticalDotsIcon } from 'modules/common/screens/TokenInfo/components/VerticalDotsIcon';
import { useGetUserTotemsQuery } from 'modules/dashboard/actions/getUserTotems';
import { useTranslation } from 'modules/i18n';
import { useReferralTotalPoints } from 'modules/referral/hooks/useReferralTotalPoints';

import { Balance } from '../Balance';
import { Card } from '../Card';
import { translation } from './translation';
import { useTotemsCardStyles } from './useTotemsCardStyles';

export function TotemsCard({ sx }: Pick<BoxProps, 'sx'>): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const { classes } = useTotemsCardStyles();

  const { isConnected } = useProviderConnect();

  const { data: totems = ZERO, isLoading: isTotemsLoading } =
    useGetUserTotemsQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: !isConnected,
    });

  const { data: referralTotems = ZERO, isLoading: isReferralTotemsLoading } =
    useReferralTotalPoints();

  const totalTotems = useMemo(
    () => totems.plus(referralTotems).decimalPlaces(3).toFormat(),
    [totems, referralTotems],
  );

  return (
    <Card sx={sx} title={t(keys.title)} titleTooltip={t(keys.tooltip)}>
      <Chip
        label={t(keys.totemsPerEth)}
        sx={{
          background: t => t.palette.secondary.main,
          color: t => t.palette.secondary.contrastText,
          fontWeight: 500,
          mb: 2,
          width: 'fit-content',
        }}
      />

      <div>
        <Balance
          iconSlot={<InceptionWhiteLogo />}
          isLoading={isTotemsLoading || isReferralTotemsLoading}
          value={
            isConnected ? (
              <Box alignItems="center" display="flex">
                {totalTotems}

                <Tooltip
                  title={
                    <Box className={classes.tooltipLabel}>
                      <Box className={classes.pair}>
                        <span>{t(keys.title)}</span>

                        <Box fontWeight={600}>
                          {totems.decimalPlaces(3).toFormat()}
                        </Box>
                      </Box>

                      <Box className={classes.pair}>
                        <span>{t(keys.referralTotems)}</span>

                        <Box fontWeight={600}>
                          {referralTotems.decimalPlaces(3).toFormat()}
                        </Box>
                      </Box>
                    </Box>
                  }
                >
                  <Box
                    component="i"
                    sx={{ display: 'flex', cursor: 'pointer' }}
                  >
                    <VerticalDotsIcon />
                  </Box>
                </Tooltip>
              </Box>
            ) : undefined
          }
        />
      </div>
    </Card>
  );
}
