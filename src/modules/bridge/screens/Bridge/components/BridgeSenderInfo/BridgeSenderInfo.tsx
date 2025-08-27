import { useFormContext } from 'react-hook-form';
import { Button } from '@mui/material';

import { useWalletConnectModal } from 'modules/auth';
import { SLICE_ADDRESS_LENGTH } from 'modules/bridge/const';
import { TBridgeFormValues } from 'modules/bridge/types';
import { getShortAddr } from 'modules/common/utils/getShortAddr';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useBridgeSenderInfoStyles } from './useBridgeSenderInfoStyles';

export function BridgeSenderInfo(): JSX.Element {
  const { classes, cx } = useBridgeSenderInfoStyles();
  const { t, keys } = useTranslation(translation);

  const { watch } = useFormContext<TBridgeFormValues>();
  const { handleOpen } = useWalletConnectModal();

  const [sender] = watch(['sender']);

  return (
    <>
      <div className={classes.label}>{t(keys.label)}</div>

      <div
        className={cx(classes.address, {
          [classes.addressPlaceholder]: !sender,
        })}
      >
        {sender
          ? getShortAddr(sender, SLICE_ADDRESS_LENGTH)
          : t(keys.placeholder)}
      </div>

      {sender ? (
        <div className={classes.hint}>{t(keys.hint)}</div>
      ) : (
        <Button size="small" variant="contained" onClick={handleOpen}>
          {t(keys.connect)}
        </Button>
      )}
    </>
  );
}
