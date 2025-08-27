import BigNumber from 'bignumber.js';

import { OTokenToRestake, TTokenToRestake } from 'modules/api';
import { useProviderConnect } from 'modules/auth';

import { useGetTokenBalanceQuery } from '../actions/getTokenBalance';
import { ACTION_CACHE_TIME, ETH_NETWORK_BY_ENV, ZERO } from '../const';
import { availableTokens } from '../featureConfig';

const tokens = Object.values<TTokenToRestake>(OTokenToRestake);

interface ILiquidTokenBalances extends Record<TTokenToRestake, BigNumber> {
  isLoading: boolean;
}

export function useLiquidTokenBalances(): ILiquidTokenBalances {
  const { isConnected } = useProviderConnect();

  const queryResults = tokens.reduce((acc, token) => {
    // ⚠️ hook inside loop
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { data = ZERO, isFetching } = useGetTokenBalanceQuery(
      { token, chainId: ETH_NETWORK_BY_ENV },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip: !isConnected || !availableTokens[token],
      },
    );

    acc[token] = data;
    acc.isLoading = acc.isLoading || isFetching;

    return acc;
  }, {} as ILiquidTokenBalances);

  return queryResults;
}
