import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getInceptionToken,
  getNativeToken,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { useTxReceipt } from 'modules/common/hooks/useTxReceipt';
import { useReferral } from 'modules/referral';
import { useAddTokenToWalletMutation } from 'modules/restaking/actions/addTokenToWallet';
import { useApproveMutation } from 'modules/restaking/actions/approve';
import { useDepositMutation } from 'modules/restaking/actions/deposit';
import { useSendEnsoTransactionMutation } from 'modules/restaking/actions/sendEnsoTransaction';
import {
  APPROVE_CACHE_KEY,
  DEPOSIT_CACHE_KEY,
  ENSO_TRANSACTION_CACHE_KEY,
} from 'modules/restaking/const';
import { useApproveSpender } from 'modules/restaking/hooks/useApproveSpender';
import { useApproveStatus } from 'modules/restaking/hooks/useApproveStatus';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';
import { useIsExternalProvider } from 'modules/restaking/hooks/useIsExternalProvider';
import { useRestakeTotalAmount } from 'modules/restaking/hooks/useRestakeTotalAmount';
import { useTokenSymbol } from 'modules/restaking/hooks/useTokenSymbol';
import { resetRestake, selectRestake } from 'modules/restaking/store/restake';

interface IUseRestakeForm {
  amount: BigNumber;
  inputAmount: BigNumber;
  isAddTokenLoading: boolean;
  isApproveButtonShown: boolean;
  isApproveLoading: boolean;
  isApproveSuccessful: boolean;
  isDepositLoading: boolean;
  isDepositSuccessful: boolean;
  isRestakingButtonShown: boolean;
  skipApprove: boolean;
  token: TTokenToRestake;
  symbol?: string;
  inceptionToken: TInceptionToken;
  handleAddTokenToWallet: VoidFunction;
  handleApprove: VoidFunction;
  handleDeposit: VoidFunction;
  chainId: EEthereumNetworkId;
}

export const useUnstakingProgress = (): IUseRestakeForm => {
  const restakeState = useSelector(selectRestake);
  const dispatch = useDispatch();
  const { referralCode } = useReferral();

  const { amount, inceptionToken, tokenAddress, fromChainId } = restakeState;

  const token = getNativeToken(inceptionToken);

  const isExternalProvider = useIsExternalProvider(restakeState);

  const { ensoQuote } = useEnsoQuote(restakeState);

  const {
    isLoading: isApproveLoading,
    isSuccess: isApproveSuccessful,
    skip: skipApprove,
  } = useApproveStatus(restakeState);

  const spender = useApproveSpender(restakeState);

  const { totalAmount, inputAmount } = useRestakeTotalAmount(restakeState);

  const { symbol } = useTokenSymbol(tokenAddress);

  const [approve, { reset: resetApprove }] = useApproveMutation({
    fixedCacheKey: APPROVE_CACHE_KEY,
  });

  const [
    deposit,
    { isLoading: isDepositReqLoading, data: depositData, reset: resetDeposit },
  ] = useDepositMutation({
    fixedCacheKey: DEPOSIT_CACHE_KEY,
  });

  const [
    sendEnsoTransaction,
    { isLoading: isEnsoReqLoading, data: EnsoData, reset: resetEnsoTx },
  ] = useSendEnsoTransactionMutation({
    fixedCacheKey: ENSO_TRANSACTION_CACHE_KEY,
  });

  const [addTokenToWallet, { isLoading: isAddTokenLoading }] =
    useAddTokenToWalletMutation();

  const { isLoading: isDepositTxLoading, isSuccessful: isDepositTxSuccessful } =
    useTxReceipt(depositData?.transactionHash);

  const { isLoading: isEnsoTxLoading, isSuccessful: isEnsoTxSuccessful } =
    useTxReceipt(EnsoData?.transactionHash);

  const amountBN = new BigNumber(amount || 0);

  const isDepositSuccessful = isDepositTxSuccessful || isEnsoTxSuccessful;

  const isRestakingButtonShown = isApproveSuccessful && !isDepositSuccessful;

  const isDepositLoading =
    isDepositReqLoading ||
    isDepositTxLoading ||
    isEnsoReqLoading ||
    isEnsoTxLoading;

  const handleApprove = () => {
    if (!spender) return;

    void approve({
      spender,
      amount: amountBN,
      tokenAddress,
      chainId: fromChainId,
    });
  };

  const handleDeposit = () => {
    if (isExternalProvider) {
      if (!ensoQuote) return;

      void sendEnsoTransaction(ensoQuote.transactionRequest);
      return;
    }

    void deposit({
      token,
      amount: amountBN,
      chainId: fromChainId,
      referralCode,
    });
  };

  const handleAddTokenToWallet = () => {
    const tokenToAdd = getInceptionToken(token);
    void addTokenToWallet({ token: tokenToAdd, chainId: ETH_NETWORK_BY_ENV });
  };

  useEffect(() => {
    return function onUmount() {
      if (isDepositSuccessful) {
        dispatch(resetRestake());
        resetApprove();
        resetDeposit();
        resetEnsoTx();
      }
    };
  }, [
    dispatch,
    isDepositSuccessful,
    resetDeposit,
    resetApprove,
    resetEnsoTx,
    isEnsoTxSuccessful,
  ]);

  return {
    amount: totalAmount,
    inputAmount,
    isAddTokenLoading,
    isApproveButtonShown:
      !isApproveSuccessful && !skipApprove && !isDepositSuccessful,
    isApproveLoading,
    isApproveSuccessful,
    isDepositLoading,
    isDepositSuccessful,
    isRestakingButtonShown,
    skipApprove,
    token,
    symbol,
    inceptionToken,
    handleAddTokenToWallet,
    handleApprove,
    handleDeposit,
    chainId: fromChainId,
  };
};
