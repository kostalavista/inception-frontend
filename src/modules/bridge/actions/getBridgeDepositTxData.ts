import {
  getBridgeDepositTxData,
  IGetBridgeDepositTxDataArgs,
  TGetBridgeDepositTxDataResult,
} from 'modules/api';
import { web3Api } from 'store/web3Api';

export const { useGetBridgeDepositTxDataQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getBridgeDepositTxData: build.query<
      TGetBridgeDepositTxDataResult,
      IGetBridgeDepositTxDataArgs
    >({
      queryFn: async ({ chainId, txHash }) => {
        return {
          data: await getBridgeDepositTxData({ chainId, txHash }),
        };
      },
    }),
  }),
});
