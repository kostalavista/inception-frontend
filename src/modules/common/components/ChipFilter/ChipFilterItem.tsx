import { ReactElement, ReactNode, useMemo } from 'react';
import { Chip } from '@mui/material';

import { useChipFilter } from './useChipFilter';
import { useChipFilterStyles } from './useChipFilterStyles';

interface IChipFilterItemProps {
  value: string | number;
  label?: ReactNode;
  icon?: ReactElement;
  disabled?: boolean;
}

export function ChipFilterItem({
  value,
  label,
  icon,
  disabled,
}: IChipFilterItemProps): JSX.Element {
  const ctx = useChipFilter();
  const { classes, cx } = useChipFilterStyles(ctx);

  const handleClick = () => ctx.handleChange(value);

  const checked = useMemo(() => ctx.value.includes(value), [ctx.value, value]);

  return (
    <Chip
      classes={{ icon: classes.icon }}
      className={cx(classes.item, {
        [classes.itemChecked]: checked,
        [classes.onlyIcon]: !label && !!icon,
      })}
      disabled={disabled}
      icon={icon}
      label={label}
      onClick={handleClick}
    />
  );
}
