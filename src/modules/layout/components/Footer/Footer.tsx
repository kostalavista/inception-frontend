import { Box, Container, Grid } from '@mui/material';

import { FooterRights } from '../FooterRights/FooterRights';
import { FooterSocials } from '../FooterSocials';

export function Footer(): JSX.Element {
  return (
    <Box component="footer" sx={{ py: 2 }}>
      <Container maxWidth={false}>
        <Grid container alignItems="center">
          <Grid
            item
            md
            sx={{
              display: 'flex',
              justifyContent: {
                xs: 'center',
                md: 'flex-start',
              },
            }}
            xs={12}
          >
            <FooterRights />
          </Grid>

          <Grid
            item
            md
            sx={{
              display: 'flex',
              justifyContent: { xs: 'center', md: 'flex-end' },
            }}
            xs={12}
          >
            <FooterSocials />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
