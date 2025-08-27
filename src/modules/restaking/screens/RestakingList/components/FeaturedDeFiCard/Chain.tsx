import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, Typography } from '@mui/material';

import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';

interface IChainProps {
  chainId: EEthereumNetworkId;
}

export function Chain({ chainId }: IChainProps): JSX.Element {
  return (
    <Box alignItems="center" display="flex" gap={0.5}>
      <NetworkIcon chainId={chainId} sx={{ fontSize: 20 }} />

      <Typography fontSize={12}>{getChainTitleById(chainId)}</Typography>
    </Box>
  );
}
