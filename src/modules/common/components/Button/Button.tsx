import { ForwardedRef, forwardRef } from 'react';
import { Button as ButtonComponent, ButtonProps } from '@mui/material';

import { Spinner } from '../Spinner';

export interface IButtonProps extends ButtonProps {
  isLoading?: boolean;
}

export const Button = forwardRef(
  (
    { isLoading, endIcon, ...props }: IButtonProps,
    ref: ForwardedRef<HTMLButtonElement>,
  ) => {
    return (
      <ButtonComponent
        ref={ref}
        component="button"
        {...props}
        endIcon={isLoading ? <Spinner size={16} /> : endIcon}
      />
    );
  },
);

Button.displayName = 'Button';
