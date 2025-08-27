import { Box, Typography } from '@mui/material';

import { Spinner } from 'modules/common/components/Spinner';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';

export function ConnectionLoading(): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <Box p={{ xs: 2, md: 5 }} pt={0} textAlign="center">
      <Box display="inline-block" m="auto" mb={5}>
        <Spinner size={70} thickness={1.5} />
      </Box>

      <Typography mb={3} variant="h3">
        {t(keys.title)}
      </Typography>

      <Typography color="grey.700" fontSize={20} fontWeight={500}>
        {t(keys.text)}
      </Typography>
    </Box>
  );
}
