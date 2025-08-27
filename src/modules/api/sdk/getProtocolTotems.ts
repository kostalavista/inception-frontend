//

import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';

/**
 * Returns Inception Totems.
 *
 * @see https://api.missionshub.xyz/v1/users/user-pts/[ProtocolID]/total-points
 * @return {Promise<BigNumber>}
 */
export const getProtocolTotems = async (): Promise<BigNumber> => {
  const { missionsHubProtocolId, genesisMissionsHubProtocolId } =
    getApiConfig();

  const inceptionTotems = await apiCall(missionsHubProtocolId);
  const genesisTotems = await apiCall(genesisMissionsHubProtocolId);

  return inceptionTotems.plus(genesisTotems);
};

async function apiCall(protocolId: string) {
  const { missionsHub } = getApiConfig();

  try {
    const response = await fetch(
      `${missionsHub}/tenants/${protocolId}/total-points`,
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
