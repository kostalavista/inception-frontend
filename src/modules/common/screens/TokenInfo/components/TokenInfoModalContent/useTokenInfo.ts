import BigNumber from 'bignumber.js';

import { getTokenAddress, TInceptionToken } from 'modules/api';
import { getXERC20Address } from 'modules/api/sdk/utils/getXERC20Address';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME,
  ETH_NETWORK_BY_ENV,
  ONE,
} from 'modules/common/const';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { useAddTokenToWalletMutation } from 'modules/restaking/actions/addTokenToWallet';

interface ITokenInfo {
  address: string;
  isAddtokenToWalletLoading: boolean;
  ratio: BigNumber;
  onAddTokenToWallet: () => void;
}

export function useTokenInfo(
  token: TInceptionToken,
  chainId = ETH_NETWORK_BY_ENV,
): ITokenInfo {
  const address = isTokenHomechain(chainId, token)
    ? getTokenAddress(chainId, token)
    : getXERC20Address(chainId, token);

  const { data: tokensRatio = TOKENS_RATIO_EMPTY_RESULT } =
    useGetTokensRatioQuery(undefined, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    });

  const [addTokenToWallet, { isLoading: isAddtokenToWalletLoading }] =
    useAddTokenToWalletMutation();

  const handleAddTokenToWallet = () => {
    void addTokenToWallet({ token, chainId });
  };

  const ratio = ONE.dividedBy(tokensRatio[token]);

  return {
    address,
    isAddtokenToWalletLoading,
    ratio,
    onAddTokenToWallet: handleAddTokenToWallet,
  };
}
