import {
  FormControlLabel,
  FormControlLabelProps,
  Radio,
  useRadioGroup,
} from '@mui/material';

import { useUnstakingMethodStyles } from './useUnstakingMethodStyles';

interface IUstakingMethodItemProps
  extends Omit<FormControlLabelProps, 'control'> {
  isDisabled?: boolean;
}

export function UnstakingMethodItem({
  value,
  isDisabled,
  ...props
}: IUstakingMethodItemProps): JSX.Element {
  const radioGroup = useRadioGroup();
  const { classes, cx } = useUnstakingMethodStyles();

  const checked = radioGroup ? radioGroup.value === value : false;

  return (
    <FormControlLabel
      className={cx(classes.item, { [classes.itemChecked]: checked })}
      control={<Radio className={classes.itemRadio} disabled={isDisabled} />}
      value={value}
      {...props}
    />
  );
}
