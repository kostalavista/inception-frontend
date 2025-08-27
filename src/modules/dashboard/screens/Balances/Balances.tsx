import { Box } from '@mui/material';

import { PointsCard } from './components/PointsCard';
import { ReferralCountCard } from './components/ReferralCountCard';
import { RestakedCard } from './components/RestakedCard';
import { TotemsCard } from './components/TotemsCard';

export function Balances(): JSX.Element {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: { xs: 2, md: 2.5 },
        gridTemplateColumns: {
          lg: '2fr 1fr 1fr',
          md: 'repeat(2, 1fr)',
        },
        gridTemplateAreas: {
          xs: '"restaked" "totems" "points" "referral"',
          md: `"restaked restaked"
              "totems points"
              "referral referral"`,
          lg: `"restaked totems points"
          "restaked referral referral"`,
        },
        mb: 2.5,
      }}
    >
      <RestakedCard sx={{ gridArea: 'restaked' }} />

      <TotemsCard sx={{ gridArea: 'totems' }} />

      <PointsCard sx={{ gridArea: 'points' }} />

      <ReferralCountCard sx={{ gridArea: 'referral' }} />
    </Box>
  );
}
