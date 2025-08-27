import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';

/**
 * Blockchains that are supported by the API.
 */
type TBlockchain =
  | 'arbitrum'
  | 'avalanche'
  | 'bsc'
  | 'eth'
  | 'fantom'
  | 'polygon'
  | 'polygon_zkevm'
  | 'syscoin'
  | 'optimism'
  | 'polygon_mumbai'
  | 'avalanche_fujiarbitrum'
  | 'avalanche'
  | 'bsc'
  | 'eth'
  | 'fantom'
  | 'polygon'
  | 'polygon_zkevm'
  | 'syscoin'
  | 'optimism'
  | 'eth_holesky'
  | 'polygon_mumbai'
  | 'avalanche_fuji';

interface IRequestParams {
  blockchain: TBlockchain;
  contractAddress?: string;
}

interface IRequestBody {
  id: number;
  jsonrpc: string;
  method: string;
  params: IRequestParams;
}

/**
 * Returns Token price in USD.
 *
 * @see https://api-docs.ankr.com/reference/post_ankr-gettokenprice
 * @return {Promise<BigNumber>}
 */
export const getTokenPrice = async (
  blockchain: TBlockchain,
  contractAddress: string,
): Promise<BigNumber> => {
  const { AAPIBaseUrl } = getApiConfig();

  const data: IRequestBody = {
    id: 1,
    jsonrpc: '2.0',
    method: 'ankr_getTokenPrice',
    params: {
      blockchain,
      contractAddress,
    },
  };

  const requestConfig: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify(data),
  };

  try {
    const response = await fetch(AAPIBaseUrl, requestConfig);
    const { result, error } = await response.json();
    if (error) {
      throw new Error(error.message);
    }

    const { usdPrice } = result;

    return new BigNumber(usdPrice);
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
};
