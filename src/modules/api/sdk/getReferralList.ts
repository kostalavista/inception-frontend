import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';

import { convertCode } from './utils/convertCode';

interface IReferral {
  address: string;
  total: string;
  firstRegistered: string;
  lastRegistered: string;
  points: string;
}

export interface IReferralData {
  address: string;
  total: BigNumber;
  firstRegistered: number;
  lastRegistered: number;
  points: BigNumber;
}

/**
 * Returns Referral List.
 *
 * @see https://api.missionshub.xyz/v1/referral/[PROTOCOL]/[CODE]/users-total-deposits
 * @return {Promise<IReferralData[]>}
 */
export const getReferralList = async (
  code: string,
): Promise<IReferralData[]> => {
  const convertedCode = convertCode(code).toLowerCase();

  const inceptionList = await apiCall('inception', convertedCode);
  const genesisList = await apiCall('genesis', convertedCode);

  return [...inceptionList, ...genesisList];
};

async function apiCall(
  protocol: 'inception' | 'genesis',
  code: string,
): Promise<IReferralData[]> {
  const { missionsHub } = getApiConfig();

  try {
    const response = await fetch(
      `${missionsHub}/referral/${protocol}/${code}/users-total-deposits`,
    );
    const res = await response.json();

    const { data = [], statusCode } = res;
    if (statusCode !== 200) {
      throw new Error('Error fetching Totems');
    }
    return data.map((item: IReferral) => ({
      ...item,
      firstRegistered: Number(item.firstRegistered) * 1000,
      lastRegistered: Number(item.lastRegistered) * 1000,
      total: new BigNumber(item.total),
      points: new BigNumber(item.points),
    }));
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
}
