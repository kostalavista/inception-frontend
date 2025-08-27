import { ReactNode } from 'react';
import { Box, SxProps, Theme, TooltipProps } from '@mui/material';

import { ReactComponent as InfoIcon } from 'assets/icons/info-icon.svg';

import { Tooltip } from '../Tooltip';

interface IInfoIconWithTooltipProps extends Pick<TooltipProps, 'placement'> {
  children?: ReactNode;
  sx?: SxProps<Theme>;
  withoutOffset?: boolean;
}

export function InfoIconWithTooltip({
  children,
  sx,
  placement,
  withoutOffset,
}: IInfoIconWithTooltipProps): JSX.Element {
  return (
    <Tooltip placement={placement} title={children}>
      <Box
        sx={{
          cursor: 'pointer',
          fontSize: theme => theme.typography.pxToRem(16),
          display: 'inline-flex',
          ml: withoutOffset ? undefined : '0',
          ...sx,
        }}
      >
        <Box
          component={InfoIcon}
          sx={{
            width: '1em',
            height: '1em',
          }}
        />
      </Box>
    </Tooltip>
  );
}
