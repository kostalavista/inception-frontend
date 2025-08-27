/* eslint-disable camelcase */
import { EEthereumNetworkId } from '@ankr.com/provider';

import { getApiConfig } from 'modules/common/apiConfig';

import { hexToBase64 } from './utils/hexToBase64';

interface IGetNotarizedDataArgs {
  chainId: EEthereumNetworkId;
  txHash: string;
}

export interface IApiNotarizedTransaction {
  id: string;
  status: 'NOTARIZED_TRANSACTION_STATUS_CONFIRMED';
  blockchain: 'BLOCKCHAIN_WEB3';
  transaction_hash: string;
  block_number: string;
  block_hash: string;
  receipt_hash: string;
  transferred_amount: string;
  chain_id: string;
  threshold_key: string;
  proposal: string;
  payload: string;
  signature: string;
  raw_payload: string;
}

export interface INotarizedTransaction {
  id: string;
  status: 'NOTARIZED_TRANSACTION_STATUS_CONFIRMED';
  blockchain: 'BLOCKCHAIN_WEB3';
  transactionHash: string;
  blockNumber: string;
  blockHash: string;
  receiptHash: string;
  transferredAmount: string;
  chainId: string;
  thresholdKey: string;
  proposal: string;
  payload: string;
  signature: string;
  newSignature: string;
  rawPayload: string;
}

export async function getNotarizedData({
  chainId,
  txHash,
}: IGetNotarizedDataArgs): Promise<INotarizedTransaction> {
  const { notarizeUrl, thresholdKey } = getApiConfig();

  try {
    const response = await fetch(notarizeUrl, {
      method: 'POST',
      body: JSON.stringify({
        threshold_key: thresholdKey,
        chain_id: chainId,
        transaction_hash: hexToBase64(txHash),
      }),
    });

    const data = await response.json();

    if (!data.notarized_transaction) {
      throw new Error('Error fetching Notarized data');
    }

    return mapNotarizeData(data.notarized_transaction);
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
}

function mapNotarizeData(
  data: IApiNotarizedTransaction,
): INotarizedTransaction {
  const myBuffer = Buffer.from(data.signature, 'base64');
  myBuffer[myBuffer.length - 1] += 27;
  let newSignature = '0x';
  myBuffer.forEach(byte => {
    // eslint-disable-next-line no-bitwise
    newSignature += `0${(byte & 0xff).toString(16)}`.slice(-2);
  });

  return {
    id: data.id,
    status: data.status,
    blockchain: data.blockchain,
    transactionHash: data.transaction_hash,
    blockNumber: data.block_number,
    blockHash: data.block_hash,
    receiptHash: data.receipt_hash,
    transferredAmount: data.transferred_amount,
    chainId: data.chain_id,
    thresholdKey: data.threshold_key,
    proposal: data.proposal,
    payload: `0x${Buffer.from(data.payload, 'base64').toString('hex')}`,
    signature: data.signature,
    newSignature,
    rawPayload: `0x${Buffer.from(data.raw_payload, 'base64').toString('hex')}`,
  };
}
