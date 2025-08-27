import { IHistoryEvent, OTokenToRestake, TTokenToRestake } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { ACTION_CACHE_TIME } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { getTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { useGetHistoryQuery } from 'modules/dashboard/actions/getHistory';

const tokens = Object.values<TTokenToRestake>(OTokenToRestake);

interface IHistoryData {
  history: IHistoryEvent[];
  isHistoryLoading: boolean;
  isHistoryError: boolean;
}

export function useHistoryData(): IHistoryData {
  const { isConnected } = useProviderConnect();

  const historyQueries = tokens.flatMap(token => {
    const chains = getTokenNetworks(token);

    return chains.map(chainId =>
      // ⚠️ hook inside loop
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useGetHistoryQuery(
        { token, chainId },
        {
          refetchOnMountOrArgChange: ACTION_CACHE_TIME,
          skip: !isConnected || !availableTokens[token],
        },
      ),
    );
  });

  const { history, isHistoryError, isHistoryLoading } = historyQueries.reduce(
    (acc, queryResult) => {
      const historyData = queryResult.data ?? [];

      acc.history.push(...historyData);
      acc.isHistoryLoading = acc.isHistoryLoading || queryResult.isLoading;
      acc.isHistoryError = acc.isHistoryError || queryResult.isError;

      return acc;
    },
    {
      history: [],
      isHistoryLoading: false,
      isHistoryError: false,
    } as IHistoryData,
  );

  return { history, isHistoryLoading, isHistoryError };
}
