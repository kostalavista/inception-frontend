import { Box, Chip, Typography } from '@mui/material';

import { Link } from 'modules/common/components/Link';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';

const ENSO_URL = 'https://www.enso.finance/';

export function ExternalProviderAlert(): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <Box borderColor="primary.main" borderLeft="2px solid" pl={1.5}>
      <Typography mb={1}>{t(keys.message)}</Typography>

      <Chip
        label={
          <Box display="flex" gap={0.5}>
            <span>{t(keys.poweredBy)}</span>

            <Link href={ENSO_URL}>{t(keys.enso)}</Link>
          </Box>
        }
        sx={{ backgroundColor: 'secondary.main', fontSize: 16 }}
      />
    </Box>
  );
}
