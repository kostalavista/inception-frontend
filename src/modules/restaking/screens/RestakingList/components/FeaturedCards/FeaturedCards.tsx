import { Box, BoxProps } from '@mui/material';

import { FeaturedDeFiCard } from '../FeaturedDeFiCard';
import { FeaturedTokensCard } from '../FeaturedTokensCard';
import { TvlCard } from '../TvlCard';

export function FeaturedCards({ sx, ...restProps }: BoxProps): JSX.Element {
  return (
    <Box
      sx={{
        ...sx,
        display: 'grid',
        gridTemplateColumns: { md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
        gap: 2.5,
      }}
      {...restProps}
    >
      <TvlCard />

      <FeaturedTokensCard />

      <FeaturedDeFiCard />
    </Box>
  );
}
