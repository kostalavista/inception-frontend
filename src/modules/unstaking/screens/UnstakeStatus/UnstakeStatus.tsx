import { Box, Container } from '@mui/material';

import { UnstakingProgress } from './components/UnstakingProgress';

export function UnstakeStatus(): JSX.Element {
  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 } }}>
      <Container maxWidth={false} sx={{ maxWidth: 618 }}>
        <UnstakingProgress />
      </Container>
    </Box>
  );
}
