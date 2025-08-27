import { Box, Container, Divider, Typography } from '@mui/material';

import { ReactComponent as RestakingIcon } from 'assets/icons/restaking.svg';
import { EigenClaimBanner } from 'modules/dashboard/components/EigenClaimBanner';
import { useTranslation } from 'modules/i18n';
import { AdvancedSwitch } from 'modules/layout/components/AdvancedSwitch';
import { useIsMDUp } from 'modules/themes';

import { FeaturedCards } from './components/FeaturedCards';
import { TokenFilters } from './components/TokenFilters';
import { TokenList } from './components/TokenList';
import { translation } from './translation';

export function RestakingList(): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const isMDUp = useIsMDUp();

  return (
    <Box component="section" sx={{ py: { xs: 2, md: 2.5 } }}>
      <Container>
        {isMDUp ? (
          <>
            <FeaturedCards sx={{ mb: 2.5 }} />

            <EigenClaimBanner />

            <Box
              alignItems="center"
              display="flex"
              gap={1.5}
              justifyContent="space-between"
              mb={4}
            >
              <Typography sx={{ fontSize: { xs: 32, md: 58 } }} variant="h1">
                {t(keys.title)}
              </Typography>

              <AdvancedSwitch />
            </Box>
          </>
        ) : (
          <Box alignItems="center" display="flex" gap={1} mb={2}>
            <RestakingIcon />

            <Typography fontWeight={500} mr="auto" variant="h5">
              {t(keys.title)}
            </Typography>

            <AdvancedSwitch size="small" />
          </Box>
        )}

        <TokenFilters />

        {isMDUp ? <Divider sx={{ my: 4 }} /> : <Box sx={{ mb: 3 }} />}

        <TokenList />
      </Container>
    </Box>
  );
}
