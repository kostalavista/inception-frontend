import { Link } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';

import { usePageTitle } from 'modules/common/hooks/usePagetitle';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { translation } from './translation';

export function PageNotFound(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  usePageTitle({ pageTitle: t(keys.notFound) });

  return (
    <Box component="section" my="auto" py={{ xs: 5, md: 8 }}>
      <Container>
        <Typography sx={{ textAlign: 'center' }} variant="h2">
          {t(keys.notFound)}
        </Typography>

        <Box sx={{ mt: 3, maxWidth: 300, mx: 'auto' }}>
          <Button
            fullWidth
            component={Link}
            to={restakingRouteConfig.restaking.generatePath()}
            variant="contained"
          >
            {t(keys.homePage)}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
