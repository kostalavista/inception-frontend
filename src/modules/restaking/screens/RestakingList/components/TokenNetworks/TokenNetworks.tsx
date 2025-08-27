import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box } from '@mui/material';

import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { Tooltip } from 'modules/common/components/Tooltip';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';

import { useTokenNetworksStyles } from './useTokenNetworksStyles';

interface ITokenNetworksProps {
  chainId?: EEthereumNetworkId | EEthereumNetworkId[];
}

export function TokenNetworks({
  chainId,
}: ITokenNetworksProps): JSX.Element | null {
  const { classes } = useTokenNetworksStyles();

  if (!chainId) return null;

  const items = Array.isArray(chainId) ? chainId : [chainId];

  return (
    <div className={classes.root}>
      {items.map(chainId => (
        <Tooltip
          key={chainId}
          title={getChainTitleById(chainId)}
          variant="outlined"
        >
          <Box className={classes.icon}>
            <NetworkIcon chainId={chainId} />
          </Box>
        </Tooltip>
      ))}
    </div>
  );
}
