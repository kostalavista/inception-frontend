const transactionRegExp = /^0x([A-Fa-f0-9]{64})$/;

/**
 * @param txHash - transaction hash
 * @returns `true` if txHash is valid
 */
export function validateTxHash(txHash?: string): txHash is string {
  if (!txHash) {
    return false;
  }

  return transactionRegExp.test(txHash);
}
