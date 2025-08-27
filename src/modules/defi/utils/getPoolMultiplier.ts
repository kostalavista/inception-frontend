import { IDeFiPoolMultipler } from 'modules/api';

const MULTIPLIER_SCALE = 1000;

interface IPoolMultipler {
  base: number;
  boost: number;
  total: number;
}

export function getPoolMultiplier(
  poolName: string,
  multipliers: IDeFiPoolMultipler[],
): IPoolMultipler {
  const poolMultiplier = multipliers.find(item =>
    item.name.toLowerCase().includes(poolName.toLowerCase()),
  );

  if (!poolMultiplier) return { base: 0, boost: 0, total: 0 };

  const base = poolMultiplier.baseMultiplier / MULTIPLIER_SCALE;
  const boost = poolMultiplier.boostMultiplier;

  const total = base * (boost ?? 1);

  return { base, boost, total };
}
