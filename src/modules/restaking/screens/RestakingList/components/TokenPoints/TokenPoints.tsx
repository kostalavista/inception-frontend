import { uid } from 'react-uid';

import { ITokenPoint, OTokenToRestake, TTokenToRestake } from 'modules/api';
import { PointsChip } from 'modules/common/components/PointsChip';
import { Tooltip } from 'modules/common/components/Tooltip';

import { useTokenPointsStyles } from './useTokenPointsStyles';

interface ITokenPointsProps {
  token: TTokenToRestake;
  points: ITokenPoint[];
}

export function TokenPoints({ token, points }: ITokenPointsProps): JSX.Element {
  const { classes, cx } = useTokenPointsStyles();

  return (
    <div className={classes.root}>
      {points.map(point => (
        <Tooltip key={uid(point)} title={point.name} variant="outlined">
          <div
            className={cx(classes.point, {
              [classes.totems]: point.isTotems,
            })}
          >
            {point.isTotems && point.multiplier ? (
              <PointsChip
                isWhite={token === OTokenToRestake.ETH}
                total={point.multiplier}
              />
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
