import { uid } from 'react-uid';

import { ITokenPoint } from 'modules/api';
import { PointsChip } from 'modules/common/components/PointsChip';
import { Tooltip } from 'modules/common/components/Tooltip';

import { useFeaturedTokensCardStyles } from './useFeaturedTokensCardStyles';

interface IRestakingPointsProps {
  points: ITokenPoint[];
}

export function Points({ points }: IRestakingPointsProps): JSX.Element {
  const { classes, cx } = useFeaturedTokensCardStyles();

  return (
    <div className={classes.points}>
      {points.map(point => (
        <Tooltip key={uid(point)} title={point.name}>
          <div
            className={cx(classes.point, {
              [classes.totems]: point.isTotems,
            })}
          >
            {point.isTotems && point.multiplier ? (
              <PointsChip total={point.multiplier} />
            ) : (
              <img
                alt={point.name}
                className={classes.pointLogo}
                src={point.logo}
              />
            )}
          </div>
        </Tooltip>
      ))}
    </div>
  );
}
