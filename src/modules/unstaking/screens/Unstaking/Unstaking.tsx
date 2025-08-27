import { UnstakingForm } from './components/UnstakingForm';
import { UnstakingNotAvailable } from './components/UnstakingNotAvailable';
import { useUnstakingTokens } from './hooks/useUnstakingTokens';

export function Unstaking(): JSX.Element {
  const tokens = useUnstakingTokens();

  if (!tokens.length) return <UnstakingNotAvailable />;

  return <UnstakingForm />;
}
