import { Tooltip as MUITooltip, TooltipProps } from '@mui/material';

import { useTooltipStyles } from './useTooltipStyles';

export interface ITooltipProps extends TooltipProps {
  maxHeight?: number;
  variant?: 'light' | 'outlined';
}

export function Tooltip({
  maxHeight,
  variant = 'light',
  classes: classesProp,
  ...restProps
}: ITooltipProps): JSX.Element {
  const { classes, cx } = useTooltipStyles({ maxHeight });
  const isLightVariant = variant === 'light';
  const isOutlinedVariant = variant === 'outlined';

  return (
    <MUITooltip
      classes={{
        ...classesProp,
        tooltip: cx(
          classes.tooltip,
          {
            [classes.withScroll]: !!maxHeight,
            [classes.lightTooltip]: isLightVariant,
            [classes.outlinedTooltip]: isOutlinedVariant,
          },
          classesProp?.tooltip,
        ),
        arrow: cx(
          classes.arrow,
          isLightVariant && classes.lightArrow,
          isOutlinedVariant && classes.outlinedArrow,
          classesProp?.arrow,
        ),
      }}
      {...restProps}
    />
  );
}
