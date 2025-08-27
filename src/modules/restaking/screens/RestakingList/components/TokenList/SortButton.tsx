import { IconButton } from '@mui/material';

import { SortIcon } from 'modules/common/components/SortIcon';

interface ISortButtonProps {
  isUp?: boolean;
  isActive?: boolean;
  onClick: () => void;
}

export function SortButton({
  isUp,
  isActive,
  onClick,
}: ISortButtonProps): JSX.Element {
  return (
    <IconButton sx={{ padding: 0 }} onClick={onClick}>
      <SortIcon
        isUp={isUp}
        sx={{ color: isActive ? 'text.primary' : 'text.secondary', height: 24 }}
      />
    </IconButton>
  );
}
