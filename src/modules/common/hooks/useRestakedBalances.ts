import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getNativeToken, OInceptionToken, TInceptionToken } from 'modules/api';
import { useProviderConnect } from 'modules/auth';

import { useGetTokenBalanceQuery } from '../actions/getTokenBalance';
import { ACTION_CACHE_TIME, ZERO } from '../const';
import { availableTokens } from '../featureConfig';
import { getTokenNetworks } from '../utils/getTokenNetworks';

const tokens = Object.values<TInceptionToken>(OInceptionToken);

type TokenBalance = { [key in EEthereumNetworkId]?: BigNumber };

interface IRestakedBalances extends Record<TInceptionToken, TokenBalance> {
  isLoading: boolean;
}

export function useRestakedBalances(): IRestakedBalances {
  const { isConnected } = useProviderConnect();

  const queryResults = tokens.reduce((acc, token) => {
    const nativeToken = getNativeToken(token);
    const networks = getTokenNetworks(token);

    acc[token] = networks.reduce((tokenBalance, chainId) => {
      // ⚠️ hook inside loop
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const { data = ZERO, isFetching } = useGetTokenBalanceQuery(
        { token, chainId },
        {
          refetchOnMountOrArgChange: ACTION_CACHE_TIME,
          skip: !isConnected || !availableTokens[nativeToken],
        },
      );

      acc.isLoading ||= isFetching;

      return { ...tokenBalance, [chainId]: data };
    }, {} as TokenBalance);

    return acc;
  }, {} as IRestakedBalances);

  return queryResults;
}
