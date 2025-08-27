import { Box, Container } from '@mui/material';

import { EigenClaimBanner } from 'modules/dashboard/components/EigenClaimBanner';
import {
  dashboardRouteConfig,
  OPortfolioTabs,
} from 'modules/dashboard/dashboardRouteConfig';

import { Balances } from '../Balances';
import { History } from '../History';
import { PortfolioAssets } from '../PortfolioAssets';
import { PortfolioUnstakes } from '../PortfolioUnstakes';
import { ProtfolioHeader } from './components/ProtfolioHeader';

export function Portfolio(): JSX.Element {
  const { tab } = dashboardRouteConfig.portfolio.useParams();

  return (
    <Box component="section" py={{ xs: 2, md: 2.5 }}>
      <Container maxWidth="xl">
        <Balances />

        <EigenClaimBanner />

        <ProtfolioHeader />

        {tab === OPortfolioTabs.portfolio && <PortfolioAssets />}

        {tab === OPortfolioTabs.unstake && <PortfolioUnstakes />}

        {tab === OPortfolioTabs.history && <History />}
      </Container>
    </Box>
  );
}
