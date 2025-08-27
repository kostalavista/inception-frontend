import { uid } from 'react-uid';

import { AssetsTableHeader } from './AssetsTableHeader';
import { AssetsTableRow } from './AssetsTableRow';
import { useAssetsSorting } from './hooks/useAssetsSorting';
import { useAssetsTableStyles } from './useAssetsTableStyles';

export function AssetsTable(): JSX.Element {
  const { classes } = useAssetsTableStyles();
  const { assets } = useAssetsSorting();

  return (
    <div className={classes.root}>
      <AssetsTableHeader />

      <div className={classes.body}>
        {assets.map(asset => (
          <AssetsTableRow
            key={uid(asset)}
            chainId={asset.chainId}
            token={asset.token}
          />
        ))}
      </div>
    </div>
  );
}
