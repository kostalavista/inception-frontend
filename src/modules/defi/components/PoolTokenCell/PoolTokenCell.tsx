import { Box } from '@mui/material';

import { TokenProfileSchema } from 'modules/airtable';
import { InferSchemaType } from 'modules/airtable/lib/types';

import { PoolTokenIcon } from '../PoolTokenIcon';

interface IPoolTokenCellProps {
  token?: InferSchemaType<typeof TokenProfileSchema>;
}

export function PoolTokenCell({ token }: IPoolTokenCellProps): JSX.Element {
  if (!token) return <>--</>;

  return (
    <Box alignItems="center" display="flex" gap={1}>
      <PoolTokenIcon sx={{ fontSize: 24 }} token={token} />

      <span>{token.symbol}</span>
    </Box>
  );
}
