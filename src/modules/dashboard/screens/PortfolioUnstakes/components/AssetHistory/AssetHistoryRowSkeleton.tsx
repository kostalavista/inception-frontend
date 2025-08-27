import { Skeleton } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { AssetHistoryCell } from './AssetHistoryCell';
import { translation } from './translation';
import { useAssetHistoryStyles } from './useAssetHistoryStyles';

export function AssetHistoryRowSkeleton(): JSX.Element {
  const { classes } = useAssetHistoryStyles();
  const { keys, t } = useTranslation(translation);

  return (
    <tr className={classes.row}>
      <AssetHistoryCell label={t(keys.amount)}>
        <Skeleton width={240} />
      </AssetHistoryCell>

      <AssetHistoryCell label={t(keys.txId)}>
        <Skeleton width={150} />
      </AssetHistoryCell>

      <AssetHistoryCell label={t(keys.date)}>
        <Skeleton width={150} />
      </AssetHistoryCell>

      <AssetHistoryCell label={t(keys.date)}>
        <Skeleton width={60} />
      </AssetHistoryCell>
    </tr>
  );
}
