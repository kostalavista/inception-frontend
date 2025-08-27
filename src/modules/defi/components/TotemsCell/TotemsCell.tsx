import { Skeleton } from '@mui/material';

import { PointsChip } from 'modules/common/components/PointsChip';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { useGetDeFiPoolMultipliersQuery } from 'modules/defi/actions/getDeFiPoolMultipliers';
import { getPoolMultiplier } from 'modules/defi/utils/getPoolMultiplier';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useTotemsCellStyles } from './useTotemsCellStyles';

interface ITotemsCellProps {
  poolName: string;
}

export function TotemsCell({ poolName }: ITotemsCellProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { data: multipliers = [], isLoading } = useGetDeFiPoolMultipliersQuery(
    undefined,
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    },
  );

  const { boost, total } = getPoolMultiplier(poolName, multipliers);

  const { classes, cx } = useTotemsCellStyles();

  return (
    <>
      {isLoading && (
        <Skeleton
          className={cx(classes.root, classes.skeleton)}
          variant="rectangular"
        />
      )}

      <PointsChip
        boost={!!boost}
        total={
          total ? t(keys.title, { multiplier: total }) : t(keys.comingSoon)
        }
      />
    </>
  );
}
