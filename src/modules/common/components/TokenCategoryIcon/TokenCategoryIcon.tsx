import { FC, forwardRef } from 'react';
import { Box, BoxProps } from '@mui/material';

import { ReactComponent as AltcoinIcon } from 'assets/icons/altcoin.svg';
import { ReactComponent as BTCIcon } from 'assets/icons/btc.svg';
import { ReactComponent as ETHIcon } from 'assets/icons/eth.svg';
import { ReactComponent as StablecoinIcon } from 'assets/icons/stablecoin.svg';
import { OTokenCategory, TTokenCategory } from 'modules/common/types';

interface IWithClassName {
  className?: string;
}

interface ITokenProtocolIconProps extends IWithClassName {
  category: TTokenCategory;
  sx?: BoxProps['sx'];
}

export const TokenCategoryIcon = forwardRef(
  ({ category, sx, ...restProps }: ITokenProtocolIconProps, ref) => {
    const icon = getCategoryIcon(category);

    if (!icon) return null;

    return (
      <Box
        sx={{ width: '1em', height: '1em', ...sx }}
        {...restProps}
        ref={ref}
        component={icon}
      />
    );
  },
);
TokenCategoryIcon.displayName = 'TokenCategoryIcon';

function getCategoryIcon(category: TTokenCategory): FC | null {
  switch (category) {
    case OTokenCategory.eth:
      return ETHIcon;
    case OTokenCategory.btc:
      return BTCIcon;
    case OTokenCategory.altcoin:
      return AltcoinIcon;
    case OTokenCategory.stablecoin:
      return StablecoinIcon;
    default:
      return null;
  }
}
