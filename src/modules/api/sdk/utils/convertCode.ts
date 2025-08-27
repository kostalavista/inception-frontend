import Web3 from 'web3';

export function convertCode(code: string): string {
  if (Web3.utils.isAddress(code)) {
    return Web3.utils.padLeft(code, 64);
  }

  return Web3.utils.padRight(Web3.utils.asciiToHex(code), 64);
}
