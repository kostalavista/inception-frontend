import BigNumber from 'bignumber.js';
import Web3 from 'web3';

import { getApiConfig } from 'modules/common/apiConfig';

/**
 * Returns Inception Totems.
 *
 * @see https://api.missionshub.xyz/v1/users/user-pts/[ProtocolID]/[ChecksumWalletAddress]
 * @return {Promise<BigNumber>}
 */
export const getUserTotems = async (account: string): Promise<BigNumber> => {
  const { missionsHubProtocolId, genesisMissionsHubProtocolId } =
    getApiConfig();

  const checkSumAddress = Web3.utils.toChecksumAddress(account);

  const inceptionTotems = await apiCall(missionsHubProtocolId, checkSumAddress);
  const genesisTotems = await apiCall(
    genesisMissionsHubProtocolId,
    checkSumAddress,
  );

  return inceptionTotems.plus(genesisTotems);
};

async function apiCall(protocolId: string, address: string) {
  const { missionsHub } = getApiConfig();

  try {
    const response = await fetch(
      `${missionsHub}/users/user-pts/${protocolId}/${address}`,
    );
    const res = await response.json();

    const { data, statusCode } = res;
    if (statusCode !== 200) {
      throw new Error('Error fetching Totems');
    }
    return new BigNumber(data);
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
}
