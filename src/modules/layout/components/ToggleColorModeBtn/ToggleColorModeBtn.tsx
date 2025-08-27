import { IconButton } from '@mui/material';

import { useColorMode } from 'modules/themes';

import { ReactComponent as ThemeIcon } from './assets/theme.svg';

export function ToggleColorModeBtn(): JSX.Element {
  const { toggleColorMode } = useColorMode();

  return (
    <IconButton
      color="primary"
      sx={{
        width: { md: 58 },
        height: { md: 58 },
        backgroundColor: 'background.paper',
      }}
      onClick={toggleColorMode}
    >
      <ThemeIcon />
    </IconButton>
  );
}
