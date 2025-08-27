import { Box, Container } from '@mui/material';

import { BridgingGroup } from './components/BridgingGroup';
import { useValidateParams } from './hooks/useValidateParams';

export function Bridging(): JSX.Element {
  useValidateParams();

  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 } }}>
      <Container maxWidth={false} sx={{ maxWidth: 618 }}>
        <BridgingGroup />
      </Container>
    </Box>
  );
}
