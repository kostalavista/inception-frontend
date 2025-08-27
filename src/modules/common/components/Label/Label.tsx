import { Typography, TypographyProps } from '@mui/material';

import { getRem } from 'modules/common/utils/styles/getRem';

interface ILabelProps extends Omit<TypographyProps, 'ref'> {
  /**
   * HTML tag name of the component
   * @default 'p'
   */
  component?: 'label' | 'p' | 'span' | 'div';
  htmlFor?: string;
}

export function Label({
  component = 'p',
  sx,
  htmlFor,
  ...restProps
}: ILabelProps): JSX.Element {
  const isLabel = component === 'label';
  return (
    <Typography
      {...restProps}
      component={component}
      htmlFor={isLabel ? htmlFor : undefined}
      sx={{
        display: 'block',
        ...sx,
        fontWeight: 500,
        fontSize: { md: getRem(18) },
      }}
    />
  );
}
