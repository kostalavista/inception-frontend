import { ChangeEvent, useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@mui/material';
import Web3 from 'web3-utils';

import { SLICE_ADDRESS_LENGTH } from 'modules/bridge/const';
import { TBridgeFormValues } from 'modules/bridge/types';
import { InputBase } from 'modules/common/components/InputBase';
import { getShortAddr } from 'modules/common/utils/getShortAddr';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useBridgeReceiverInfoStyles } from './useBridgeReceiverInfoStyles';

export function BridgeReceiverInfo(): JSX.Element {
  const { classes } = useBridgeReceiverInfoStyles();
  const { t, keys } = useTranslation(translation);

  const { setValue: setFormValue, watch } = useFormContext<TBridgeFormValues>();
  const [value, setValue] = useState('');
  const [masked, setMasked] = useState(true);
  const [sender, receiver] = watch(['sender', 'receiver']);

  const displayValue = masked
    ? getShortAddr(value, SLICE_ADDRESS_LENGTH)
    : value;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const handleFocus = () => setMasked(false);

  const handleBlur = () => {
    if (Web3.isAddress(value)) {
      setFormValue('receiver', value);
    } else {
      setFormValue('receiver', '');
      setValue('');
    }

    setMasked(true);
  };

  const handleSetAsSender = () => {
    setValue(sender);
    setFormValue('receiver', sender);
  };

  useEffect(() => {
    setValue(receiver);
  }, [receiver, setValue]);

  return (
    <>
      <div className={classes.label}>{t(keys.label)}</div>

      <InputBase
        className={classes.input}
        placeholder={t(keys.placeholder)}
        value={displayValue}
        onBlur={handleBlur}
        onChange={handleChange}
        onFocus={handleFocus}
      />

      <Button size="small" variant="contained" onClick={handleSetAsSender}>
        {t(keys.setAsSender)}
      </Button>
    </>
  );
}
