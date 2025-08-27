import { RestakeForm } from 'modules/restaking/components/RestakeForm';
import { RestakeNotAvailable } from 'modules/restaking/components/RestakeNotAvailable';
import { useRestakeTokens } from 'modules/restaking/hooks/useRestakeTokens';

export function Restake(): JSX.Element {
  const tokens = useRestakeTokens();

  if (!tokens.length) return <RestakeNotAvailable />;

  return <RestakeForm />;
}
