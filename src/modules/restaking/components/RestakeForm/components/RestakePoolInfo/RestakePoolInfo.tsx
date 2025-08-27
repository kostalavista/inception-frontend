import { useFormContext } from 'react-hook-form';
import { Typography } from '@mui/material';

import { useTranslation } from 'modules/i18n';
import { BonusMark } from 'modules/restaking/components/BonusMark';
import { useHasBonus } from 'modules/restaking/hooks/useHasBonus';

import { RestakeFormValues } from '../../types';
import { Points } from './Points';
import { Stats } from './Stats';
import { translation } from './translation';
import { useRestakePoolInfoStyles } from './useRestakePoolInfoStyles';

export function RestakePoolInfo(): JSX.Element {
  const { classes } = useRestakePoolInfoStyles();
  const { t, keys } = useTranslation(translation);
  const { watch } = useFormContext<RestakeFormValues>();

  const [inceptionToken] = watch(['inceptionToken']);

  const hasBonus = useHasBonus(inceptionToken);

  return (
    <div className={classes.root}>
      <Stats />

      <Points />

      {hasBonus && (
        <div className={classes.flashUnstakeAvailable}>
          <Typography fontSize={10}>{t(keys.flashUnstakeAvailable)}</Typography>

          <BonusMark className={classes.flashUnstakeIcon} />
        </div>
      )}
    </div>
  );
}
