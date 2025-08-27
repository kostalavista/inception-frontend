import { Box, Container } from '@mui/material';

import { useProviderConnect } from 'modules/auth/hooks/useProviderConnect';
import { useWalletConnectModal } from 'modules/auth/hooks/useWalletConnectModal';

import { NotConnected } from './components/NotConnected';

interface IConnectionGuardProps {
  children: JSX.Element;
}

export function ConnectionGuard({
  children,
}: IConnectionGuardProps): JSX.Element {
  const { isConnected } = useProviderConnect();
  const { handleOpen } = useWalletConnectModal();

  if (isConnected) {
    return children;
  }

  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 }, my: 'auto' }}>
      <Container>
        <NotConnected onConnectClick={handleOpen} />
      </Container>
    </Box>
  );
}
