import { Link } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Button } from '@mui/material';

import { TInceptionToken } from 'modules/api';
import { defiRouteConfig } from 'modules/defi';
import { useTranslation } from 'modules/i18n';

import { ReactComponent as BoostIcon } from './assets/boost.svg';
import { translation } from './translation';

interface IBoostButtonProps {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

export function BoostButton({
  token,
  chainId,
}: IBoostButtonProps): JSX.Element {
  const { t, keys } = useTranslation(translation);

  return (
    <Button
      fullWidth
      color="secondary"
      component={Link}
      sx={{
        fontSize: theme => theme.typography.pxToRem(18),
        gap: 0.5,
        bgcolor: 'unset',
        border: '1px solid',
        borderColor: 'secondary.main',
      }}
      to={defiRouteConfig.defi.generatePath({ token, chainId })}
    >
      {t(keys.title)}

      <BoostIcon />
    </Button>
  );
}
