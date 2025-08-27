import { DeFiPoolSchema } from 'modules/airtable';
import { InferAnyPopulateSchemaType } from 'modules/airtable/lib/types';
import { ITokenPoint } from 'modules/api';

const X1_MULTIPLIER = '1x';
const TOTEMS_NAME = 'Totems';

export type TPoolPointsType = InferAnyPopulateSchemaType<
  typeof DeFiPoolSchema,
  'pointsProfile'
>;

export function getPoolPoints(pool: TPoolPointsType): ITokenPoint[] {
  if (!pool.pointsProfile) return [];

  return pool.pointsProfile.reduce((acc, profile, index) => {
    const [attachment] = profile.logo ?? [];

    if (!attachment) return acc;

    const multiplier = pool.pointsMultiplier[index]?.trim();

    acc.push({
      name: profile.name,
      logo: attachment.url,
      multiplier: multiplier === X1_MULTIPLIER ? undefined : multiplier,
      isTotems: profile.name === TOTEMS_NAME,
    });

    return acc;
  }, [] as ITokenPoint[]);
}
