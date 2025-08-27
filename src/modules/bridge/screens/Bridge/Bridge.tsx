import { FormProvider } from 'react-hook-form';

import { FinishBridgeModal } from 'modules/bridge/components/FinishBridgeModal';
import { useBridgeTokens } from 'modules/bridge/hooks/useBridgeTokens';

import { BridgeForm } from './components/BridgeForm';
import { BridgeNotAvailable } from './components/BridgeNotAvailable';
import { useBridgeForm } from './hooks/useBridgeForm';

export function Bridge(): JSX.Element {
  const { form, onSubmit } = useBridgeForm();
  const tokens = useBridgeTokens();

  if (!tokens.length) return <BridgeNotAvailable />;

  return (
    <FormProvider {...form}>
      <BridgeForm onSubmit={onSubmit} />

      <FinishBridgeModal />
    </FormProvider>
  );
}
