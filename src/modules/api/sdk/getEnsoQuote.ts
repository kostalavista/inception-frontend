import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';
import { ZERO_ADDRESS } from 'modules/common/const';

import { getErc20Scale } from './getErc20Scale';
import { IEnsoTransactionRequest } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { convertToWei } from './utils/convertToWei';

export interface IGetEnsoQuoteArgs {
  account: string;
  fromChain: EEthereumNetworkId;
  toChain: EEthereumNetworkId;
  fromToken: string;
  toToken: string;
  amount: BigNumber;
  slippage: BigNumber;
}

interface IGetEnsoRequestQueryParams {
  fromAddress: string;
  spender: string;
  receiver: string;
  tokenIn: string;
  amountIn: string;
  tokenOut: string;
  chainId: string;
  /*
   * Routing strategy either router, delegate or ensowallet
   * */
  routingStrategy?: 'router' | 'delegate' | 'ensowallet';
  /*
   * Flag that indicates whether to calculate and return the price impact of the transaction
   * */
  priceImpact?: string;
  /*
   * (Optional) Slippage in basis points. Default value is 300 for 3%
   * */
  slippage?: string;
  /*
   * (Optional) Fee in basis points. Must be in range 0-100. If specified, this percentage of amountIn value will be sent to feeReceiver
   * */
  fee?: string;
  /*
   * (Optional) Ethereum address that will receive the collected fee amount if fee was provided.
   * */
  feeReceiver?: string;
  /*
   * (Optional) If entering with EOA, Amount of tokenIn (ERC20) that needs to be approved to the wallet before the transaction in wei
   * */
  tokenInAmountToApprove?: string;
  /*
   * (Optional) If entering with EOA, Amount of tokenIn (Ether) that needs to be transfer to the wallet before the transaction in wei
   * */
  tokenInAmountToTransfer?: string;
}

type TEnsoResponse =
  | {
      id: string;
      route: {
        action: string;
        protocol: string;
        tokenIn: string[];
        tokenOut: string[];
        positionInId?: string[];
        positionOutId?: string[];
      }[];
      gas: string;
      amountOut: string;
      createdAt: number;
      tx: {
        data: string;
        to: string;
        from: string;
        value: string;
      };
      feeAmount?: string[];
      priceImpact?: string | null;
    }
  | {
      statusCode: number;
      error: unknown[];
      message: string[];
    };

export interface IGetEnsoQuoteResult {
  toolName?: string;
  fromAmount: BigNumber;
  toAmount: BigNumber;
  approvalAddress: string;
  transactionRequest: IEnsoTransactionRequest;
}

const ENSO_ETH_ADDRESS = '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee';
const DEFAULT_SLIPPAGE = new BigNumber(0.3);
const SLIPPAGE_MULTIPLIER = 100;

export async function getEnsoQuote({
  account,
  fromChain,
  toChain,
  fromToken,
  toToken,
  amount,
  slippage: customSlippage,
}: IGetEnsoQuoteArgs): Promise<IGetEnsoQuoteResult | null> {
  const { bff } = getApiConfig();

  const scale = await getErc20Scale({
    tokenAddress: fromToken,
    chainId: fromChain,
  });

  const isNativeToken = fromToken === ZERO_ADDRESS;

  const slippage = customSlippage.isZero() ? DEFAULT_SLIPPAGE : customSlippage;

  const fromAmount = convertToWei(amount, scale);
  const params: IGetEnsoRequestQueryParams = {
    chainId: toChain.toString(),
    tokenIn: isNativeToken ? ENSO_ETH_ADDRESS : fromToken,
    tokenOut: toToken,
    amountIn: fromAmount,
    spender: account,
    receiver: account,
    fromAddress: account,
    routingStrategy: 'router',
    slippage: slippage.multipliedBy(SLIPPAGE_MULTIPLIER).toFormat(),
  };

  const searchParams = new URLSearchParams(
    params as unknown as Record<string, string>,
  );

  const url = `${bff}/enso/route?${searchParams.toString()}`;

  const response = await fetch(url, {
    headers: {
      accept: 'application/json',
    },
  });

  const data: TEnsoResponse = await response.json();

  if ('message' in data) {
    throw data;
  }

  const quote = {
    toolName:
      data.route?.map(({ protocol }) => protocol).join(' → ') || 'unknown',
    fromAmount: amount,
    toAmount: convertFromWei(data.amountOut),
    approvalAddress: data.tx.to,
    transactionRequest: {
      chainId: fromChain,
      data: data.tx.data,
      from: data.tx.from,
      gasLimit: data.gas,
      to: data.tx.to,
      value: data.tx.value,
    },
  };

  return quote;
}
