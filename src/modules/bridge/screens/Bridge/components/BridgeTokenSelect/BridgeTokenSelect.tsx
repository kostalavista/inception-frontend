import { Controller, useFormContext } from 'react-hook-form';

import { TBridgeFormValues } from 'modules/bridge/types';
import { SelectTokenWithSearch } from 'modules/common/components/SelectWithSearch';

import { useBridgeTokens } from '../../../../hooks/useBridgeTokens';

export function BridgeTokenSelect(): JSX.Element {
  const { control } = useFormContext<TBridgeFormValues>();
  const tokens = useBridgeTokens();

  return (
    <Controller
      control={control}
      name="token"
      render={({ field }) => (
        <SelectTokenWithSearch items={tokens} {...field} />
      )}
    />
  );
}
