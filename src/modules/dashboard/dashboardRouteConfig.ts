import { createSearchParams } from 'react-router-dom';
import { createRouteConfig } from '@ankr.com/utils';

import { ROOT_PATH } from 'modules/common/const';
import { useQueryParams } from 'modules/common/hooks/useQueryParams';

export const OPortfolioTabs = {
  portfolio: 'portfolio',
  unstake: 'unstake',
  history: 'history',
} as const;

export type TPortfolioTab =
  (typeof OPortfolioTabs)[keyof typeof OPortfolioTabs];

const CLAIM_STATUS_PATH = `${ROOT_PATH}claim-status/`;

const PORTFOLIO_PATH = `${ROOT_PATH}portfolio/`;

interface IPortfolioParams {
  tab: TPortfolioTab;
}

interface IClaimStatusParams {
  txHash: string;
  token: string;
}

export const dashboardRouteConfig = createRouteConfig(
  {
    /**
     * @deprecated will be removed in the future after portfolio is implemented
     */
    dashboard: {
      path: ROOT_PATH,
      generatePath: () => ROOT_PATH,
    },

    portfolio: {
      path: PORTFOLIO_PATH,
      generatePath: (params?: IPortfolioParams) => {
        if (!params) {
          return PORTFOLIO_PATH;
        }

        const { tab } = params;
        const searchParams = createSearchParams({ tab });
        return `${PORTFOLIO_PATH}?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();
        const tab = queryParams.get('tab') ?? undefined;

        return {
          tab: getValidTab(tab),
        };
      },
    },

    claimStatus: {
      path: CLAIM_STATUS_PATH,
      generatePath: ({ txHash, token }: IClaimStatusParams) => {
        const searchParams = createSearchParams({ txHash, token });
        return `${CLAIM_STATUS_PATH}?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();

        return {
          txHash: queryParams.get('txHash') ?? undefined,
          token: queryParams.get('token') ?? undefined,
        };
      },
    },
  },
  ROOT_PATH,
);

function getValidTab(tab?: string): TPortfolioTab {
  if (Object.values(OPortfolioTabs).includes(tab as TPortfolioTab)) {
    return tab as TPortfolioTab;
  }

  return OPortfolioTabs.portfolio;
}
