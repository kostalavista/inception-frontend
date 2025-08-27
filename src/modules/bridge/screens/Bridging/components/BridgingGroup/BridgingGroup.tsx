import { ReactComponent as BridgingIcon } from 'assets/icons/bridging.svg';
import { useTranslation } from 'modules/i18n';

import { BridgingStatus } from '../BridgingStatus';
import { BridgingSummary } from '../BridgingSummary';
import { translation } from './translation';
import { useBridgingGroupStyles } from './useBridgingGroupStyles';

export function BridgingGroup(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useBridgingGroupStyles();

  return (
    <div className={classes.root}>
      <div className={classes.title}>
        <BridgingIcon />

        {t(keys.bridging)}
      </div>

      <div className={classes.content}>
        <BridgingSummary />

        <BridgingStatus />
      </div>
    </div>
  );
}
