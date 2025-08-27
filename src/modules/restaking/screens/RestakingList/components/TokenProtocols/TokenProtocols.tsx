import { Box } from '@mui/material';

import { TokenProtocolIcon } from 'modules/common/components/TokenProtocolIcon';
import { Tooltip } from 'modules/common/components/Tooltip';
import { TTokenProtocol } from 'modules/common/types';
import { getTokenProtocolName } from 'modules/common/utils/getTokenProtocolName';

import { useTokenProtocolsStyles } from './useTokenProtocolsStyles';

interface ITokenProtocolsProps {
  protocol?: TTokenProtocol | TTokenProtocol[];
}

export function TokenProtocols({
  protocol,
}: ITokenProtocolsProps): JSX.Element | null {
  const { classes } = useTokenProtocolsStyles();

  if (!protocol) return null;

  const items = Array.isArray(protocol) ? protocol : [protocol];

  return (
    <div className={classes.root}>
      {items.map(protocol => (
        <Tooltip
          key={protocol}
          title={getTokenProtocolName(protocol)}
          variant="outlined"
        >
          <Box className={classes.icon}>
            <TokenProtocolIcon protocol={protocol} />
          </Box>
        </Tooltip>
      ))}
    </div>
  );
}
