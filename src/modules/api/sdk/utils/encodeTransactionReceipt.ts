import { rlp } from 'ethereumjs-util';
import Web3 from 'web3';
import { TransactionReceipt } from 'web3-core';

export function encodeTransactionReceipt(
  txReceipt: TransactionReceipt,
): string {
  const rlpLogs = txReceipt.logs.map(log => {
    return [log.address, log.topics, Buffer.from(log.data.substring(2), 'hex')];
  });
  const rlpReceipt = [
    Web3.utils.numberToHex(Number(txReceipt.status)),
    Web3.utils.numberToHex(txReceipt.cumulativeGasUsed),
    rlpLogs,
  ];
  const encodedReceipt: Buffer = rlp.encode(rlpReceipt);
  return `0x${encodedReceipt.toString('hex')}`;
}
