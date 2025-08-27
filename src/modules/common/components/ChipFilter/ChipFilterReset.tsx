import { ReactElement, ReactNode, useMemo } from 'react';
import { Chip } from '@mui/material';

import { useChipFilter } from './useChipFilter';
import { useChipFilterStyles } from './useChipFilterStyles';

interface IChipFilterResetProps {
  label?: ReactNode;
  icon?: ReactElement;
  className?: string;
}

export function ChipFilterReset({
  label,
  icon,
  className,
}: IChipFilterResetProps): JSX.Element {
  const ctx = useChipFilter();
  const { classes, cx } = useChipFilterStyles(ctx);

  const handleClick = () => ctx.handleReset();

  const checked = useMemo(() => ctx.value.length === 0, [ctx.value]);

  return (
    <Chip
      className={cx(
        classes.item,
        { [classes.itemChecked]: checked },
        className,
      )}
      icon={icon}
      label={label}
      onClick={handleClick}
    />
  );
}
