import { Box, Typography } from '@mui/material';

interface IProtocolProps {
  name: string;
  logo: string;
}

export function Protocol({ name, logo }: IProtocolProps): JSX.Element {
  return (
    <Box alignItems="center" display="flex" gap={0.5}>
      <Box component="img" src={logo} sx={{ width: 20, height: 20 }} />

      <Typography fontSize={12}>{name}</Typography>
    </Box>
  );
}
