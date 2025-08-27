import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getFlashWithdrawFeeRange, TInceptionToken } from 'modules/api';
import { ZERO } from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TResult = {
  min: BigNumber;
  max: BigNumber;
};

type TArgs = {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
};

export const DEFAULT_COMMISSION_RANGE = {
  min: ZERO,
  max: ZERO,
};

export const { useGetFlashUnstakeCommissionRangeQuery } =
  web3Api.injectEndpoints({
    endpoints: build => ({
      getFlashUnstakeCommissionRange: build.query<TResult, TArgs>({
        queryFn: queryFnNotifyWrapper<TArgs, never, TResult>(
          async ({ token, chainId }) => {
            return {
              data: await getFlashWithdrawFeeRange(token, chainId),
            };
          },
          error =>
            getExtendedErrorText(
              error,
              t('request-error.get-flash-unstake-commission'),
            ),
        ),
      }),
    }),
  });
