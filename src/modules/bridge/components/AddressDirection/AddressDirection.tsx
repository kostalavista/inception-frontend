import { Box } from '@mui/material';

import { ReactComponent as ArrowRightIcon } from 'assets/icons/arrow-right.svg';
import { getShortAddr } from 'modules/common/utils/getShortAddr';

interface IAddressDirectionProps {
  sender: string;
  receiver: string;
}

export function AddressDirection({
  sender,
  receiver,
}: IAddressDirectionProps): JSX.Element {
  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap={1}>
      <div>{getShortAddr(sender)}</div>

      <Box component={ArrowRightIcon} />

      <div>{getShortAddr(receiver)}</div>
    </Box>
  );
}
