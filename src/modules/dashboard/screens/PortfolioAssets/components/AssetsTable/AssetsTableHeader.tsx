import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useAssetsTableStyles } from './useAssetsTableStyles';

export function AssetsTableHeader(): JSX.Element {
  const { classes } = useAssetsTableStyles();
  const { keys, t } = useTranslation(translation);

  return (
    <div className={classes.header}>
      <ul className={classes.row}>
        <li className={classes.col}>{t(keys.asset)}</li>

        <li className={classes.col}>{t(keys.price)}</li>

        <li className={classes.col}>{t(keys.balance)}</li>

        <li className={classes.col}>{t(keys.apr)}</li>
      </ul>
    </div>
  );
}
