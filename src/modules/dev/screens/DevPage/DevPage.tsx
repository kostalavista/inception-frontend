import { Container, Typography } from '@mui/material';

import { ReferralKey } from './components/ReferralKey';

export function DevPage(): JSX.Element {
  return (
    <Container sx={{ py: 5 }}>
      <Typography sx={{ mb: 4 }}>Dev page. For testing purpose only</Typography>

      <ReferralKey />
    </Container>
  );
}
