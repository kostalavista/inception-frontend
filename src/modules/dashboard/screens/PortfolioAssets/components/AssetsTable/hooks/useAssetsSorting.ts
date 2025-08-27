import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getNativeToken, TInceptionToken, TTokenToRestake } from 'modules/api';
import {
  defaultLstAPRs,
  useGetLstAPRQuery,
} from 'modules/common/actions/getLstAPR';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { useRestakedBalances } from 'modules/common/hooks/useRestakedBalances';
import { selectPortfolioFilters } from 'modules/dashboard/screens/Portfolio/store/portfolioFilters';
import { OSortKey } from 'modules/dashboard/screens/Portfolio/types';

interface IAsset {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
  balance: BigNumber;
}

interface IUseAssetsSorting {
  assets: IAsset[];
  isLoading: boolean;
}

export function useAssetsSorting(): IUseAssetsSorting {
  const { sortKey, sortOrder, filterNetworks } = useSelector(
    selectPortfolioFilters,
  );

  const { data: aprs = defaultLstAPRs, isLoading: isAprLoading } =
    useGetLstAPRQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    });

  const { isLoading: isBalancesLoading, ...balances } = useRestakedBalances();

  const assets = getActiveData(
    Object.entries(balances).flatMap(([tokenKey, tokenBalance]) => {
      const token = tokenKey as TInceptionToken;

      return Object.entries(tokenBalance).map(([chainId, balance]) => ({
        token,
        chainId: Number(chainId) as EEthereumNetworkId,
        balance,
      }));
    }) as IAsset[],
  );

  const filteredAssets = useMemo(
    () =>
      assets.filter(({ chainId }) => {
        let cond = true;

        if (filterNetworks.length) {
          cond &&= filterNetworks.includes(chainId);
        }

        return cond;
      }),
    [assets, filterNetworks],
  );

  const sortedAssets = useMemo(() => {
    switch (sortKey) {
      case OSortKey.lrtBalance:
        return sortByBalance(filteredAssets);
      case OSortKey.lrtApr:
        return sortByApr(filteredAssets, aprs);
      default:
        return filteredAssets;
    }
  }, [filteredAssets, aprs, sortKey]);

  return {
    assets: sortOrder === 'asc' ? sortedAssets : sortedAssets.reverse(),
    isLoading: isBalancesLoading || isAprLoading,
  };
}

function sortByBalance(assets: IAsset[]): IAsset[] {
  return assets.sort((a, b) => a.balance.comparedTo(b.balance));
}

function sortByApr(assets: IAsset[], aprs: Record<TTokenToRestake, BigNumber>) {
  return assets.sort((a, b) => {
    const nativeTokenA = getNativeToken(a.token);
    const nativeTokenB = getNativeToken(b.token);

    return aprs[nativeTokenA].comparedTo(aprs[nativeTokenB]);
  });
}

/**
 * @returns data only for available tokens
 */
function getActiveData(assets: IAsset[]): IAsset[] {
  return assets.filter(({ token }) => {
    const nativeToken = getNativeToken(token);

    return availableTokens[nativeToken];
  });
}
