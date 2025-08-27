import { ZERO_DECIMAL_PLACES } from '@ankr.com/common/src/utils/const';
import { Box, BoxProps, Chip } from '@mui/material';

import { ReactComponent as EigenLayerIcon } from 'assets/icons/eigen-layer-rounded-icon.svg';
import { ReactComponent as PearlsIcon } from 'assets/icons/pearls.svg';
import { useProviderConnect } from 'modules/auth';
import { ACTION_CACHE_TIME_LONG, ZERO } from 'modules/common/const';
import { useGetUserEigenLayerPointsQuery } from 'modules/dashboard/actions/getUserEigenLayerPoints';
import { useGetUserPearlsQuery } from 'modules/dashboard/actions/getUserPearls';
import { useTranslation } from 'modules/i18n';

import { Balance } from '../Balance';
import { Card } from '../Card';
import { translation } from './translation';

export function PointsCard({ sx }: Pick<BoxProps, 'sx'>): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const { isConnected } = useProviderConnect();

  const { data: elPoints = ZERO, isLoading: isElPointsLoading } =
    useGetUserEigenLayerPointsQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
      skip: !isConnected,
    });

  const { data: pearls = ZERO, isLoading: isPearlsLoading } =
    useGetUserPearlsQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
      skip: !isConnected,
    });

  return (
    <Card sx={sx} title={t(keys.title)}>
      <Chip
        label={t(keys.share)}
        sx={{
          background: t => t.palette.secondary.main,
          color: t => t.palette.secondary.contrastText,
          fontWeight: 500,
          mb: 2,
          width: 'fit-content',
        }}
      />

      <Box display="flex" flexWrap="wrap" gap={5} mt="auto">
        <Balance
          iconSlot={
            <Box component={EigenLayerIcon} sx={{ width: 32, height: 32 }} />
          }
          isLoading={isElPointsLoading}
          value={
            isConnected
              ? elPoints.decimalPlaces(ZERO_DECIMAL_PLACES).toFormat()
              : undefined
          }
        />

        <Balance
          iconSlot={
            <Box component={PearlsIcon} sx={{ width: 32, height: 32 }} />
          }
          isLoading={isPearlsLoading}
          value={
            isConnected
              ? pearls.decimalPlaces(ZERO_DECIMAL_PLACES).toFormat()
              : undefined
          }
        />
      </Box>
    </Card>
  );
}
