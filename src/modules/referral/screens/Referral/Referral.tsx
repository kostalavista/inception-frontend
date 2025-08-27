import { Box, Container } from '@mui/material';

import { MyReferrals } from '../MyReferrals';
import { ReferralStats } from '../ReferralStats';

export function Referral(): JSX.Element {
  return (
    <Box component="section" py={{ xs: 2, md: 2.5 }}>
      <Container maxWidth="xl">
        <Box display="flex" flexDirection="column" gap={2}>
          <ReferralStats />

          <MyReferrals />
        </Box>
      </Container>
    </Box>
  );
}
