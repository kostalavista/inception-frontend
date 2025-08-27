import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box } from '@mui/material';

import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { Tooltip } from 'modules/common/components/Tooltip';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';

import { useNetworkCellStyles } from './useNetworkCellStyles';

interface INetworkCellProps {
  chainId?: EEthereumNetworkId | EEthereumNetworkId[];
}

export function NetworkCell({
  chainId,
}: INetworkCellProps): JSX.Element | null {
  const { classes } = useNetworkCellStyles();

  if (!chainId) return null;

  const ids = Array.isArray(chainId) ? chainId : [chainId];

  return (
    <div className={classes.root}>
      {ids.map(id => (
        <Tooltip key={id} title={getChainTitleById(id)} variant="outlined">
          <Box className={classes.icon}>
            <NetworkIcon chainId={id} />
          </Box>
        </Tooltip>
      ))}
    </div>
  );
}
