import { ForwardedRef, forwardRef, PropsWithChildren } from 'react';
import { Select, SelectProps } from '@mui/material';

import { ReactComponent as AngleDownIcon } from './assets/angle-down.svg';
import { useSelectOutlineStyles } from './useSelectOutlineStyles';

export type TSelectOutlineProps<T> = Omit<SelectProps<T>, 'variant'>;

function SelectOutlineInner<T>(
  props: TSelectOutlineProps<T>,
  ref: ForwardedRef<HTMLSelectElement>,
) {
  const {
    classes: externalClasses,
    className,
    MenuProps,
    ...restProps
  } = props;
  const { classes, cx } = useSelectOutlineStyles();

  return (
    <Select
      {...restProps}
      ref={ref}
      disableUnderline
      classes={{
        ...externalClasses,
        select: cx(classes.select, externalClasses?.select),
        iconFilled: cx(classes.icon, externalClasses?.iconFilled),
      }}
      className={cx(classes.root, className)}
      IconComponent={AngleDownIcon}
      MenuProps={{
        ...MenuProps,
        classes: {
          list: classes.menuList,
        },
      }}
      variant="filled"
    />
  );
}

export const SelectOutline = forwardRef(SelectOutlineInner) as <T>(
  props: PropsWithChildren<TSelectOutlineProps<T>> & {
    ref?: ForwardedRef<HTMLSelectElement>;
  },
) => JSX.Element;
