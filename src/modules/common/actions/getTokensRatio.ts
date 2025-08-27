import { OInceptionToken, OTokenToRestake } from 'modules/api';
import {
  getTokensRatio,
  IGetTokensRatioResult,
} from 'modules/api/sdk/getTokensRatio';
import { ONE } from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const TOKENS_RATIO_EMPTY_RESULT: IGetTokensRatioResult = {
  [OTokenToRestake.rETH]: ONE,
  [OTokenToRestake.stETH]: ONE,
  [OTokenToRestake.ankrETH]: ONE,
  [OTokenToRestake.cbETH]: ONE,
  [OTokenToRestake.wBETH]: ONE,
  [OTokenToRestake.oETH]: ONE,
  [OTokenToRestake.osETH]: ONE,
  [OTokenToRestake.swETH]: ONE,
  [OTokenToRestake.ETHx]: ONE,
  [OTokenToRestake.sfrxETH]: ONE,
  [OTokenToRestake.mETH]: ONE,
  [OTokenToRestake.lsETH]: ONE,
  [OTokenToRestake.ETH]: ONE,
  [OTokenToRestake.EIGEN]: ONE,
  [OTokenToRestake.tBTC]: ONE,
  [OTokenToRestake.slisBNB]: ONE,
  [OTokenToRestake.sFRAX]: ONE,
  [OTokenToRestake.wstETH]: ONE,
  [OInceptionToken.instETH]: ONE,
  [OInceptionToken.inrETH]: ONE,
  [OInceptionToken.inankrETH]: ONE,
  [OInceptionToken.incbETH]: ONE,
  [OInceptionToken.inwbETH]: ONE,
  [OInceptionToken.inoETH]: ONE,
  [OInceptionToken.inosETH]: ONE,
  [OInceptionToken.inswETH]: ONE,
  [OInceptionToken.inETHx]: ONE,
  [OInceptionToken.insfrxETH]: ONE,
  [OInceptionToken.inmETH]: ONE,
  [OInceptionToken.inlsETH]: ONE,
  [OInceptionToken.inETH]: ONE,
  [OInceptionToken.inEIGEN]: ONE,
  [OInceptionToken.intBTC]: ONE,
  [OInceptionToken.inslisBNB]: ONE,
  [OInceptionToken.insFRAX]: ONE,
  [OInceptionToken.inwstETHs]: ONE,
};

export const { useGetTokensRatioQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getTokensRatio: build.query<IGetTokensRatioResult, void>({
      queryFn: queryFnNotifyWrapper<void, never, IGetTokensRatioResult>(
        async () => ({
          data: await getTokensRatio(),
        }),
        error =>
          getExtendedErrorText(error, t('request-error.get-tokens-ratio')),
      ),
    }),
  }),
});
