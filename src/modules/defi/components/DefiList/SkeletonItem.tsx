import { Skeleton } from '@mui/material';

import { featureConfig } from 'modules/common/featureConfig';

import { useDefiListStyles } from './useDefiListStyles';

export function SkeletonItem(): JSX.Element {
  const { classes, cx } = useDefiListStyles();

  return (
    <div
      className={cx(classes.item, classes.listItem, {
        [classes.itemWithStat]: featureConfig.isDeFiStatEnabled,
      })}
    >
      <div>
        <Skeleton width={150} />
      </div>

      <div>
        <Skeleton width={80} />
      </div>

      <div>
        <Skeleton width={80} />
      </div>

      <div>
        <Skeleton width={90} />
      </div>

      <div>
        <Skeleton width={110} />
      </div>

      <div>
        <Skeleton width={90} />
      </div>

      {featureConfig.isDeFiStatEnabled && (
        <>
          <div>
            <Skeleton width={70} />
          </div>

          <div>
            <Skeleton width={70} />
          </div>
        </>
      )}

      <div>
        <Skeleton width={150} />
      </div>

      <div>
        <Skeleton width={90} />
      </div>
    </div>
  );
}
