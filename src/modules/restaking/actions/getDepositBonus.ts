import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getDepositBonus, TInceptionToken, TTokenToRestake } from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TArgs = {
  amount: BigNumber;
  token: TTokenToRestake | TInceptionToken;
  chainId?: EEthereumNetworkId;
};

type TResult = BigNumber;

export const { useGetDepositBonusQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getDepositBonus: build.query<TResult, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, TResult>(
        async ({ amount, token, chainId = ETH_NETWORK_BY_ENV }) => {
          return {
            data: await getDepositBonus(token, amount, chainId),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-deposit-bonus')),
      ),
    }),
  }),
});
