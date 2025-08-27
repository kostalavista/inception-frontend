import { Box } from '@mui/material';

import { OTokenToRestake } from 'modules/api';
import { availableTokens } from 'modules/common/featureConfig';

import { UnstakedAsset } from '../UnstakedAsset';

const tokens = Object.values(OTokenToRestake).filter(
  token => availableTokens[token],
);

export function UnstakesList(): JSX.Element {
  return (
    <Box
      sx={{
        display: 'grid',
        gridGap: theme => theme.spacing(3),
      }}
    >
      {tokens.map(token => (
        <UnstakedAsset key={token} token={token} />
      ))}
    </Box>
  );
}
