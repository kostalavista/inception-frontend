import BigNumber from 'bignumber.js';

import { OWithdrawMethod, TWithdrawMethod } from 'modules/api/sdk/types';
import { IWeb3ContractTransaction } from 'modules/common/types';

import { convertNumberToHex } from '../utils/convertNumberToHex';
import { getNetworkConfig } from '../utils/getNetworkConfig';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

interface IGetWithdrawTx {
  txn: IWeb3ContractTransaction;
  contractAddr: string;
}

export async function getGenesisWithdrawTxn(
  userAddress: string,
  amount: BigNumber.Value,
  method: TWithdrawMethod,
): Promise<IGetWithdrawTx> {
  const provider = await getReadProvider();
  const {
    contracts: { inETHPool },
  } = getNetworkConfig(provider.currentChain);

  const contract = getGenesisPoolContract(provider);

  const txn = await (() => {
    if (method === OWithdrawMethod.flashWithdraw) {
      return contract.methods.flashUnstake(
        convertNumberToHex(amount),
        userAddress,
      );
    }

    return contract.methods.unstake(userAddress, convertNumberToHex(amount));
  })();

  return {
    txn,
    contractAddr: inETHPool,
  };
}
