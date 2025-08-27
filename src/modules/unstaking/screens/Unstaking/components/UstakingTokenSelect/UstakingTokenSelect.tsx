import { Controller, useFormContext } from 'react-hook-form';

import { SelectTokenWithSearch } from 'modules/common/components/SelectWithSearch';

import { useUnstakingTokens } from '../../hooks/useUnstakingTokens';
import { IUnstakingFormData } from '../../types';

export function UstakingTokenSelect(): JSX.Element {
  const { control } = useFormContext<IUnstakingFormData>();
  const tokens = useUnstakingTokens();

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
