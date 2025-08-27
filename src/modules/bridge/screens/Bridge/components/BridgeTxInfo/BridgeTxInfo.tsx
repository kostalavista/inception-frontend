import { Stack } from '@mui/material';

import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useBridgeTxInfoStyles } from './useBridgeTxInfoStyles';

export function BridgeTxInfo(): JSX.Element {
  const { classes } = useBridgeTxInfoStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <div className={classes.root}>
      <div className={classes.item}>
        <Stack alignItems="center" direction="row" gap={0.25}>
          {t(keys.txFee)}

          <InfoIconWithTooltip>{t(keys.txFeeTooltip)}</InfoIconWithTooltip>
        </Stack>

        <div>{t(keys.free)}</div>
      </div>

      <div className={classes.item}>
        <div>{t(keys.ensureYouHaveEnough)}</div>
      </div>
    </div>
  );
}
