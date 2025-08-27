import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getFlashCapacity, TInceptionToken } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface IArgs {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

export const { useGetFlashCapacityQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getFlashCapacity: build.query<BigNumber, IArgs>({
      queryFn: queryFnNotifyWrapper<IArgs, never, BigNumber>(
        async ({ token, chainId }) => {
          return {
            data: await getFlashCapacity(token, chainId),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-flash-capacity')),
      ),
    }),
  }),
});
