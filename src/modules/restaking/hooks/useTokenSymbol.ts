import { getTokenToRestakeByAddress } from 'modules/api';
import { useGetErc20SymbolQuery } from 'modules/common/actions/getErc20Symbol';
import {
  ACTION_CACHE_TIME_LONG,
  ETH_NETWORK_BY_ENV,
} from 'modules/common/const';

interface IUseTokenSymbol {
  symbol?: string;
  isLoading: boolean;
}

export function useTokenSymbol(tokenAddress: string): IUseTokenSymbol {
  const token = getTokenToRestakeByAddress(tokenAddress);

  const { data: erc20symbol, isLoading } = useGetErc20SymbolQuery(
    { tokenAddress, chainId: ETH_NETWORK_BY_ENV },
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
      skip: !!token,
    },
  );

  return { symbol: token || erc20symbol, isLoading };
}
