import { Box, Container, Divider, Typography } from '@mui/material';

import { DefiList } from 'modules/defi/components/DefiList';
import { useTranslation } from 'modules/i18n';
import { useIsMDUp } from 'modules/themes';

import { DefiFilters } from '../../components/DefiFilters';
import { useValidateParams } from '../../hooks/useValidateParams';
import { translation } from './translation';

export function DeFi(): JSX.Element {
  useValidateParams();

  const { keys, t } = useTranslation(translation);
  const isMDUp = useIsMDUp();

  return (
    <Box component="section" sx={{ py: { xs: 2, md: 6 } }}>
      <Container maxWidth="xl">
        <Typography component="h2" mb={3} variant="h1">
          {t(keys.defiTitle)}
        </Typography>

        <DefiFilters />

        {isMDUp ? <Divider sx={{ my: 4 }} /> : <Box sx={{ mb: 3 }} />}

        <DefiList />
      </Container>
    </Box>
  );
}
