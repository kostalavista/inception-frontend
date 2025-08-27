/* eslint-disable camelcase */
import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';
import { ZERO } from 'modules/common/const';

const { bff } = getApiConfig();
const EL_POINTS_URL = `${bff}/dune/el-points`;

interface IEigenLayerPointsByVault {
  address: string;
  restaked_points: number;
  staked_now: number;
}

interface IGetEigenLayerPointsResponse {
  result: {
    rows: IEigenLayerPointsByVault[];
  };
}

/**
 * Returns Eigen Layer points.
 *
 * @return {Promise<BigNumber>}
 */
export async function getEigenLayerPoints(): Promise<BigNumber> {
  const response = await fetch(EL_POINTS_URL);
  const result: IGetEigenLayerPointsResponse = await response.json();

  const totalPoints = result.result.rows.reduce(
    (acc, row) => acc.plus(row.restaked_points),
    ZERO,
  );

  return totalPoints;
}
