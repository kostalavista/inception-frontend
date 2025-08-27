import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';

import { convertCode } from './utils/convertCode';

/**
 * Returns Referral Count.
 *
 * @see https://api.missionshub.xyz/v1/referral/[PROTOCOL]/[CODE]/count
 * @return {Promise<BigNumber>}
 */
export const getReferralCount = async (code: string): Promise<BigNumber> => {
  const convertedCode = convertCode(code).toLowerCase();

  const inceptionCount = await apiCall('inception', convertedCode);
  const genesisCount = await apiCall('genesis', convertedCode);

  return inceptionCount.plus(genesisCount);
};

async function apiCall(
  protocol: 'inception' | 'genesis',
  code: string,
): Promise<BigNumber> {
  const { missionsHub } = getApiConfig();

  try {
    const response = await fetch(
      `${missionsHub}/referral/${protocol}/${code}/count`,
    );
    const res = await response.json();

    const { data, statusCode } = res;
    if (statusCode !== 200) {
      throw new Error('Error fetching Totems');
    }
    return new BigNumber(data.count);
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
}
