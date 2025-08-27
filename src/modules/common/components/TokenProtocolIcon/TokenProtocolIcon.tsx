import { forwardRef } from 'react';
import { Box, BoxProps } from '@mui/material';

import EigenlayerUrl from 'assets/icons/eigen-gray.png';
import SymbioticUrl from 'assets/icons/symbiotic.png';
import { OTokenProtocol, TTokenProtocol } from 'modules/common/types';

interface IWithClassName {
  className?: string;
}

interface ITokenProtocolIconProps extends IWithClassName {
  protocol: TTokenProtocol;
  sx?: BoxProps['sx'];
}

export const TokenProtocolIcon = forwardRef(
  ({ protocol, sx, ...restProps }: ITokenProtocolIconProps, ref) => {
    const protocolIcon = getProtocolIcon(protocol);

    return (
      <Box
        sx={{ width: '1em', height: '1em', ...sx }}
        {...restProps}
        ref={ref}
        component="img"
        src={protocolIcon}
      />
    );
  },
);
TokenProtocolIcon.displayName = 'TokenProtocolIcon';

function getProtocolIcon(protocol: TTokenProtocol): string {
  switch (protocol) {
    case OTokenProtocol.eigenlayer:
      return EigenlayerUrl;
    case OTokenProtocol.symbiotic:
      return SymbioticUrl;
    default:
      throw new Error('Unknown protocol');
  }
}
