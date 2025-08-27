import { getWriteProvider } from 'modules/api';
import {
  getEnsoQuote,
  IGetEnsoQuoteArgs,
  IGetEnsoQuoteResult,
} from 'modules/api/sdk/getEnsoQuote';
import { web3Api } from 'store/web3Api';

type Args = Omit<IGetEnsoQuoteArgs, 'account'>;

export const { useGetEnsoQuoteQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getEnsoQuote: build.query<IGetEnsoQuoteResult | null, Args>({
      queryFn: async ({ fromToken, ...args }) => {
        const { currentAccount } = await getWriteProvider();

        return {
          data: await getEnsoQuote({
            ...args,
            fromToken,
            account: currentAccount,
          }),
        };
      },
    }),
  }),
});
