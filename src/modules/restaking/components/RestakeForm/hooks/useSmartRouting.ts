import { useFormContext } from 'react-hook-form';

import { RestakeFormValues } from '../types';

const DEFAULT_SLIPPAGE_VALUE = '0.3';

interface IUseSmartRoutingResult {
  slippage: string;
  isActive: boolean;
  toggle(): void;
}

export function useSmartRouting(): IUseSmartRoutingResult {
  const { watch, setValue } = useFormContext<RestakeFormValues>();

  const [slippage] = watch(['slippage']);
  const isActive = !slippage;

  const toggle = () => {
    if (isActive) {
      setValue('slippage', DEFAULT_SLIPPAGE_VALUE);
    } else {
      setValue('slippage', '');
    }
  };

  return {
    slippage,
    isActive,
    toggle,
  };
}
