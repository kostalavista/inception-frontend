import { Select as MuiSelect, SelectProps } from '@mui/material';

import { ReactComponent as AngleDownIcon } from './assets/angle-down.svg';
import { useSelectStyles } from './useSelectStyles';

type ISelectProps<T> = Omit<SelectProps<T>, 'variant'>;

export function Select<T = string>({
  className,
  classes: classesProp,
  MenuProps,
  ...restProps
}: ISelectProps<T>): JSX.Element {
  const { classes, cx } = useSelectStyles();

  return (
    <MuiSelect
      {...restProps}
      disableUnderline
      classes={{
        select: cx(classes.select, classesProp?.select),
        icon: cx(classes.icon, classesProp?.icon),
      }}
      className={cx(classes.root, className)}
      IconComponent={AngleDownIcon}
      MenuProps={{
        ...MenuProps,
        classes: {
          paper: cx(classes.menuPaper, MenuProps?.classes?.paper),
          list: cx(classes.menuList, MenuProps?.classes?.list),
        },
      }}
      variant="filled"
    />
  );
}
