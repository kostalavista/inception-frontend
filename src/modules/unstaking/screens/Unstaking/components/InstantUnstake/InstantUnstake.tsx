import BigNumber from 'bignumber.js';

import { ReactComponent as AlertIcon } from 'assets/icons/alert.svg';
import { ReactComponent as ClockIcon } from 'assets/icons/clock.svg';
import { ReactComponent as FlashIcon } from 'assets/icons/flash.svg';
import { TTokenToRestake } from 'modules/api';
import { DECIMAL_PLACES } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useInstantUnstakeStyles } from './useInstantUnstakeStyles';

interface IInstantUnstakeProps {
  capacity: BigNumber;
  token: TTokenToRestake;
  isInsufficient?: boolean;
  isLoading?: boolean;
}

export function InstantUnstake({
  capacity,
  token,
  isInsufficient,
  isLoading,
}: IInstantUnstakeProps): JSX.Element | null {
  const { classes } = useInstantUnstakeStyles();
  const { t, keys } = useTranslation(translation);

  const capacityText = t('unit.token-value', {
    value: capacity.decimalPlaces(DECIMAL_PLACES).toFormat(),
    token,
  });

  if (isLoading) {
    return null;
  }

  if (isInsufficient) {
    return (
      <div className={classes.root}>
        <div className={classes.title}>
          <AlertIcon className={classes.titleIcon} />

          <span>{t(keys.insufficientCapacity, { value: capacityText })}</span>
        </div>

        <ol className={classes.list}>
          <li className={classes.listItem}>{t(keys.bridge)}</li>

          <li className={classes.listItem}>
            <span>{t(keys.use)}</span>

            <FlashIcon className={classes.listItemIcon} />

            <span>{t(keys.flashOrStandard)}</span>
          </li>
        </ol>
      </div>
    );
  }

  return (
    <div className={classes.root}>
      <div className={classes.title}>
        <ClockIcon className={classes.titleIcon} />

        <span>{t(keys.instantUnstake)}</span>
      </div>

      <div className={classes.poolInfo}>
        <div className={classes.poolInfoItem}>{t(keys.receive)}</div>

        <div className={classes.poolInfoItem}>
          <span>{t(keys.poolCapacity)}</span>

          <strong>{capacityText}</strong>
        </div>
      </div>
    </div>
  );
}
