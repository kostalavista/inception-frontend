import { Box } from '@mui/material';

import { HUNDRED_PERCENT } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useRestakedRatio } from './useRestakedRatio';
import { useRestakedRatioHovers } from './useRestakedRatioHovers';
import { useRestakedRatioStyles } from './useRestakedRatioStyles';

interface IRestakedRatioProps {
  className?: string;
}

export function RestakedRatio({ className }: IRestakedRatioProps): JSX.Element {
  const { restakedPercent, isConnected } = useRestakedRatio();
  const { t, keys } = useTranslation(translation);

  const { classes, cx } = useRestakedRatioStyles({
    percent: restakedPercent,
  });

  const {
    isRestakedHovered,
    isNonRestakedHovered,
    onRestakedMouseOver,
    onRestakedMouseOut,
    onNonRestakedMouseOver,
    onNonRestakedMouseOut,
  } = useRestakedRatioHovers();

  const isZeroPercent = restakedPercent === 0;
  const isHundredPercent = restakedPercent === 100;

  const restakedPercentText = t('unit.percentage-value', {
    value: restakedPercent,
  });

  const nonRestakedPercentText = t('unit.percentage-value', {
    value: HUNDRED_PERCENT - restakedPercent,
  });

  const restakedTitle = isConnected
    ? `${t(keys.restaked)}: ${restakedPercentText}`
    : t(keys.restaked);

  const nonRestakedTitle = isConnected
    ? `${t(keys.nonRestaked)}: ${nonRestakedPercentText}`
    : t(keys.nonRestaked);

  return (
    <Box className={cx(classes.root, className)}>
      <div className={classes.progress}>
        {!isZeroPercent && (
          <span
            className={cx(
              classes.line,
              classes.lineActive,
              isHundredPercent && classes.noMargin,
              isRestakedHovered && classes.lineHovered,
            )}
            title={restakedTitle}
            onBlur={onRestakedMouseOut}
            onFocus={onRestakedMouseOver}
            onMouseOut={onRestakedMouseOut}
            onMouseOver={onRestakedMouseOver}
          />
        )}

        {!isHundredPercent && (
          <span
            className={cx(
              classes.line,
              classes.lineRest,
              isNonRestakedHovered && classes.lineHovered,
            )}
            title={nonRestakedTitle}
            onBlur={onNonRestakedMouseOut}
            onFocus={onNonRestakedMouseOver}
            onMouseOut={onNonRestakedMouseOut}
            onMouseOver={onNonRestakedMouseOver}
          />
        )}
      </div>

      <div className={classes.footer}>
        <div className={classes.info}>
          <div
            className={classes.infoItem}
            onBlur={onRestakedMouseOut}
            onFocus={onRestakedMouseOver}
            onMouseOut={onRestakedMouseOut}
            onMouseOver={onRestakedMouseOver}
          >
            <i
              className={cx(
                classes.infoItemIcon,
                classes.infoItemIconWhite,
                isRestakedHovered && classes.infoItemIconBig,
              )}
            />

            {restakedTitle}
          </div>

          <div
            className={classes.infoItem}
            onBlur={onNonRestakedMouseOut}
            onFocus={onNonRestakedMouseOver}
            onMouseOut={onNonRestakedMouseOut}
            onMouseOver={onNonRestakedMouseOver}
          >
            <i
              className={cx(
                classes.infoItemIcon,
                isNonRestakedHovered && classes.infoItemIconBig,
              )}
            />

            {nonRestakedTitle}
          </div>
        </div>
      </div>
    </Box>
  );
}
