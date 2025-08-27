import { Box } from '@mui/material';

import {
  dashboardRouteConfig,
  OPortfolioTabs,
} from 'modules/dashboard/dashboardRouteConfig';

import { PortfolioSorting } from '../PortfolioSorting';
import { Tabs } from '../Tabs';

export function ProtfolioHeader(): JSX.Element {
  const { tab } = dashboardRouteConfig.portfolio.useParams();
  const isPortfolioTab = tab === OPortfolioTabs.portfolio;

  const withSorting = isPortfolioTab;

  return (
    <Box
      sx={{
        display: 'grid',
        alignItems: 'center',
        gridTemplateColumns: withSorting ? { md: '1fr auto' } : undefined,
        gap: theme => theme.spacing(2, 2.5),
        mb: 2.5,
      }}
    >
      <Tabs />

      {isPortfolioTab && <PortfolioSorting />}
    </Box>
  );
}
