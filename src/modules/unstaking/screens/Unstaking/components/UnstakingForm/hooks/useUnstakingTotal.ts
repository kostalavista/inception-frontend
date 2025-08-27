import BigNumber from 'bignumber.js';

import { getNativeToken, TInceptionToken } from 'modules/api';
import {
  TOKENS_RATIO_EMPTY_RESULT,
  useGetTokensRatioQuery,
} from 'modules/common/actions/getTokensRatio';
import {
  ACTION_CACHE_TIME,
  DECIMAL_PLACES,
  ONE,
  ZERO,
} from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { translation } from '../translation';

interface IUnstakingTotal {
  receiveAmount: BigNumber;
  isRatioLoading: boolean;
  isAmountLoading: boolean;
  ratioText: string;
}

interface IUseRestakingTotalProps {
  amount?: string;
  token: TInceptionToken;
}

export function useUnstakingTotal({
  token,
  amount: amountValue,
}: IUseRestakingTotalProps): IUnstakingTotal {
  const { t, keys } = useTranslation(translation);
  const amount = amountValue ? new BigNumber(amountValue) : ZERO;
  const nativeToken = getNativeToken(token);

  const {
    data: ratioData = TOKENS_RATIO_EMPTY_RESULT,
    isLoading: isRatioLoading,
  } = useGetTokensRatioQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const receiveAmount = amount.isZero()
    ? amount
    : amount.dividedBy(ratioData[token]);

  const ratioAmount = ONE.dividedBy(ratioData[token]);

  const ratioText = t(keys.ratio, {
    token,
    nativeToken,
    amount: ratioAmount.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  return {
    receiveAmount,
    isRatioLoading,
    isAmountLoading: isRatioLoading,
    ratioText,
  };
}
