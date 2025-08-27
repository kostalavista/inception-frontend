import { getApiConfig } from 'modules/common/apiConfig';

export interface IDeFiPoolMultipler {
  id: string;
  name: string;
  baseMultiplier: number;
  boostMultiplier: number;
}

/**
 * Returns Inception Totems.
 *
 * @see https://api.missionshub.xyz/v1/custom/inceptionlrt/defi
 * @return {Promise<BigNumber>}
 */
export const getDefiPoolMultipliers = async (): Promise<
  IDeFiPoolMultipler[]
> => {
  const { missionsHub } = getApiConfig();

  try {
    const response = await fetch(`${missionsHub}/custom/inceptionlrt/defi`);
    const res = await response.json();

    const { data, statusCode } = res;
    if (statusCode !== 200) {
      throw new Error('Error fetching DeFi pool multiplier');
    }
    return data;
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
};
