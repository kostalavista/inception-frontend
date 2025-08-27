import {
  dashboardRouteConfig,
  OPortfolioTabs,
} from 'modules/dashboard/dashboardRouteConfig';
import { useUnstakedAssets } from 'modules/dashboard/hooks/useUnstakedAssets';
import { useTranslation } from 'modules/i18n';

import { Tab } from './Tab';
import { TabsList } from './TabsList';
import { translation } from './translation';

export function Tabs(): JSX.Element {
  const { tab } = dashboardRouteConfig.portfolio.useParams();
  const { keys, t } = useTranslation(translation);
  const { pendingUnstakesCount } = useUnstakedAssets();

  return (
    <TabsList>
      <Tab
        href={dashboardRouteConfig.portfolio.generatePath()}
        isActive={tab === OPortfolioTabs.portfolio}
      >
        {t(keys.portfolio)}
      </Tab>

      <Tab
        count={pendingUnstakesCount}
        href={dashboardRouteConfig.portfolio.generatePath({
          tab: OPortfolioTabs.unstake,
        })}
        isActive={tab === OPortfolioTabs.unstake}
      >
        {t(keys.unstake)}
      </Tab>

      <Tab
        href={dashboardRouteConfig.portfolio.generatePath({
          tab: OPortfolioTabs.history,
        })}
        isActive={tab === OPortfolioTabs.history}
      >
        {t(keys.history)}
      </Tab>
    </TabsList>
  );
}
