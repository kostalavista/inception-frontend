import { bridgeRouteConfig } from 'modules/bridge';
import { DOCS_LINK, GET_TEST_TOKENS_LINK, IS_PROD } from 'modules/common/const';
import { dashboardRouteConfig } from 'modules/dashboard';
import { defiRouteConfig } from 'modules/defi';
import { t, useLocaleMemo } from 'modules/i18n';
import { referralRouteConfig } from 'modules/referral';
import { restakingRouteConfig } from 'modules/restaking';

interface INavItem {
  title: string;
  link: string;
  showLinkIcon?: boolean;
}

export const useNavigationItems = (): INavItem[] => {
  return useLocaleMemo<INavItem[]>(
    () => [
      {
        title: t('navigation.restaking'),
        link: restakingRouteConfig.restaking.generatePath(),
      },
      {
        title: t('navigation.portfolio'),
        link: dashboardRouteConfig.portfolio.generatePath(),
      },
      {
        title: t('navigation.defi'),
        link: defiRouteConfig.defi.generatePath(),
      },
      {
        title: t('navigation.referral'),
        link: referralRouteConfig.referral.generatePath(),
      },
      {
        title: t('navigation.bridge'),
        link: bridgeRouteConfig.bridge.generatePath(),
      },
      {
        title: t('navigation.docs'),
        link: DOCS_LINK,
      },
      ...(!IS_PROD
        ? [
            {
              title: t('navigation.test-tokens'),
              link: GET_TEST_TOKENS_LINK,
              showLinkIcon: true,
            },
          ]
        : []),
    ],
    [],
  );
};
