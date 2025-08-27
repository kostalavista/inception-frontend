import { useRadioIconStyles } from './useRadioIconStyles';

interface IRadioIconProps {
  checked?: boolean;
}

export function RadioIcon({ checked = false }: IRadioIconProps): JSX.Element {
  const { classes, cx } = useRadioIconStyles();

  return <span className={cx(classes.root, checked && classes.checked)} />;
}
