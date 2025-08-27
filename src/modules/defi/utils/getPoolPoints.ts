import { getPoolPoints, ITokenPoint, TDeFiPoolData } from 'modules/api';

export function getPoolsPoints(pools: TDeFiPoolData[]): ITokenPoint[] {
  return pools.reduce((acc, pool) => {
    const poolPoints = getPoolPoints(pool);

    if (!poolPoints.length) return acc;

    const uniquePoints = poolPoints.filter(
      point => !acc.some(item => item.name === point.name),
    );

    return acc.concat(uniquePoints);
  }, [] as ITokenPoint[]);
}
