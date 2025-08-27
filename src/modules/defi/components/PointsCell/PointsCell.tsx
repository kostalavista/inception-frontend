import { ReactNode } from 'react';
import { uid } from 'react-uid';
import { Typography } from '@mui/material';

import { ITokenPoint } from 'modules/api';
import { PointsChip } from 'modules/common/components/PointsChip';
import { Tooltip } from 'modules/common/components/Tooltip';

import { usePointsCellStyles } from './usePointsCellStyles';

interface IPointsCellProps {
  points: ITokenPoint[];
  maxVisible?: number;
  detailed?: boolean;
  prepend?: ReactNode;
}

export function PointsCell({
  points,
  detailed,
  maxVisible = Infinity,
  prepend,
}: IPointsCellProps): JSX.Element {
  const { classes, cx } = usePointsCellStyles();

  const visiblePoints = points.slice(0, maxVisible);
  const hiddenPoints = points.slice(maxVisible);

  return (
    <div className={classes.root}>
      {prepend && (
        <div className={cx({ [classes.detailed]: detailed })}>{prepend}</div>
      )}

      {visiblePoints.map(point => (
        <Tooltip key={uid(point)} title={point.name}>
          <div
            className={cx(classes.point, {
              [classes.totems]: point.isTotems,
              [classes.detailed]: detailed,
            })}
          >
            {detailed && (!!point.multiplier || point.isTotems) ? (
              <PointsChip
                avatar={
                  !point.isTotems ? (
                    <img
                      alt={point.name}
                      className={classes.pointLogo}
                      src={point.logo}
                    />
                  ) : undefined
                }
                boost={point.isTotems && !!point.multiplier}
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

      {hiddenPoints.length > 0 && (
        <Tooltip
          title={
            <div className={classes.pointsList}>
              {hiddenPoints.map(point => (
                <div key={uid(point)} className={classes.pointRow}>
                  <img
                    alt={point.name}
                    className={classes.pointLogo}
                    src={point.logo}
                  />

                  <span>
                    {[point.multiplier, point.name].filter(Boolean).join(' ')}
                  </span>
                </div>
              ))}
            </div>
          }
        >
          <Typography className={classes.counter}>
            +{hiddenPoints.length}
          </Typography>
        </Tooltip>
      )}
    </div>
  );
}
