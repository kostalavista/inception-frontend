import { authInvestor, getWriteProvider } from 'modules/api';
import { InvestorCacheTags, web3Api } from 'store/web3Api';

export const { useAuthInvestorMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    authInvestor: build.mutation<void, string>({
      queryFn: async (key: string) => {
        const provider = await getWriteProvider();

        await authInvestor({
          address: provider.currentAccount,
          key,
        });

        return {
          data: undefined,
        };
      },
      invalidatesTags: [InvestorCacheTags.inviteStatus],
    }),
  }),
});
