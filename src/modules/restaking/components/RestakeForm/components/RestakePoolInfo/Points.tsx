import { useFormContext } from 'react-hook-form';
import { uid } from 'react-uid';
import { Box, Chip } from '@mui/material';

import { ReactComponent as LightningIcon } from 'assets/icons/lightning.svg';
import { Tooltip } from 'modules/common/components/Tooltip';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';
import { useGetTokenPointsQuery } from 'modules/restaking/actions/getTokenPoints';

import { RestakeFormValues } from '../../types';
import { translation } from './translation';
import { useRestakePoolInfoStyles } from './useRestakePoolInfoStyles';

export function Points(): JSX.Element | null {
  const { classes } = useRestakePoolInfoStyles();
  const { t, keys } = useTranslation(translation);

  const { watch } = useFormContext<RestakeFormValues>();

  const [inceptionToken, toChainId] = watch(['inceptionToken', 'toChainId']);

  const { data: tokenPoints = [] } = useGetTokenPointsQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const { points } =
    tokenPoints.find(
      item => item.token === inceptionToken && item.chainId === toChainId,
    ) || {};

  if (!points?.length) return null;

  return (
    <div className={classes.pointsBox}>
      <div className={classes.title}>{t(keys.points)}</div>

      <Box alignItems="center" display="flex" flexWrap="wrap" gap={1}>
        {points?.map(point => (
          <Tooltip key={uid(point)} title={point.name} variant="outlined">
            <Chip
              className={classes.point}
              icon={
                <Box
                  alt={point.name}
                  component="img"
                  src={point.logo}
                  sx={{ height: 20 }}
                />
              }
              label={
                <Box alignItems="center" display="flex" gap={0.5}>
                  <Box
                    component={LightningIcon}
                    sx={{ color: t => t.palette.primary.light }}
                  />

                  <span>{point.multiplier || '1x'}</span>
                </Box>
              }
            />
          </Tooltip>
        ))}
      </Box>
    </div>
  );
}
