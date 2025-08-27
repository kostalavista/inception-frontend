import { useCallback, useEffect, useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { SwapNetworkButton } from 'modules/bridge/components/SwapNetworkButton';
import { TBridgeFormValues } from 'modules/bridge/types';
import { SelectNetworkWithSearch } from 'modules/common/components/SelectWithSearch';
import { getBridgeTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { useTranslation } from 'modules/i18n';

import { BridgeReceiverInfo } from '../BridgeReceiverInfo';
import { BridgeSenderInfo } from '../BridgeSenderInfo';
import { translation } from './translation';
import { useBridgeNetworksControlStyles } from './useBridgeNetworksControlStyles';

export function BridgeNetworksControl(): JSX.Element {
  const { classes } = useBridgeNetworksControlStyles();
  const { t, keys } = useTranslation(translation);

  const { control, watch, setValue } = useFormContext<TBridgeFormValues>();

  const [fromChainId, toChainId, token] = watch([
    'fromChainId',
    'toChainId',
    'token',
    'receiver',
  ]);

  const availableChains = getBridgeTokenNetworks(token);

  const fromChains = useMemo(
    () => availableChains.filter(chain => chain !== toChainId),
    [toChainId, availableChains],
  );

  const toChains = useMemo(
    () => availableChains.filter(chain => chain !== fromChainId),
    [fromChainId, availableChains],
  );

  useEffect(() => {
    if (!toChains.includes(toChainId)) {
      setValue('toChainId', toChains[0]);
    } else if (!fromChains.includes(fromChainId)) {
      setValue('fromChainId', fromChains[0]);
    }
  }, [toChains, toChainId, fromChains, fromChainId, setValue]);

  const handleClick = useCallback(() => {
    setValue('fromChainId', toChainId);
    setValue('toChainId', fromChainId);
  }, [fromChainId, toChainId, setValue]);

  return (
    <div className={classes.root}>
      <div className={classes.column}>
        <div className={classes.label}>{t(keys.from)}</div>

        <Controller
          control={control}
          name="fromChainId"
          render={({ field }) => (
            <SelectNetworkWithSearch items={fromChains} {...field} />
          )}
        />

        <BridgeSenderInfo />
      </div>

      <SwapNetworkButton onClick={handleClick} />

      <div className={classes.column}>
        <div className={classes.label}>{t(keys.to)}</div>

        <Controller
          control={control}
          name="toChainId"
          render={({ field }) => (
            <SelectNetworkWithSearch items={toChains} {...field} />
          )}
        />

        <BridgeReceiverInfo />
      </div>
    </div>
  );
}
