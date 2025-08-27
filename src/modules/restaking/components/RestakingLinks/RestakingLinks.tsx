import { NavLink, NavLinkProps } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box } from '@mui/material';

import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { bridgeRouteConfig } from 'modules/bridge';
import { useBridgeTokens } from 'modules/bridge/hooks/useBridgeTokens';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';
import { unstakingRouteConfig } from 'modules/unstaking';

import { translation } from './translation';
import { useRestakingLinksStyles } from './useRestakingLinksStyles';

interface IRestakingLinksProps {
  token?: TTokenToRestake;
  chainId?: EEthereumNetworkId;
  inceptionToken?: TInceptionToken;
}

export function RestakingLinks({
  token = OTokenToRestake.stETH,
  chainId = ETH_NETWORK_BY_ENV,
  inceptionToken = OInceptionToken.instETH,
}: IRestakingLinksProps): JSX.Element {
  const { classes, cx } = useRestakingLinksStyles();
  const { keys, t } = useTranslation(translation);

  const bridgeTokens = useBridgeTokens();

  const restakingLink = restakingRouteConfig.restake.generatePath({
    token,
    chainId,
    inceptionToken,
  });

  const unstakingLink = unstakingRouteConfig.unstaking.generatePath({
    inceptionToken,
    chainId,
  });

  const bridgeLink = bridgeRouteConfig.bridge.generatePath({
    inceptionToken,
  });

  const className: NavLinkProps['className'] = ({ isActive }) => {
    return cx(classes.link, isActive && classes.linkActive);
  };

  return (
    <Box className={classes.root}>
      <NavLink className={className} to={restakingLink}>
        {t(keys.restake)}
      </NavLink>

      <NavLink className={className} to={unstakingLink}>
        {t(keys.unstake)}
      </NavLink>

      <NavLink
        className={props =>
          cx(className(props), { [classes.linkDisabled]: !bridgeTokens.length })
        }
        to={bridgeLink}
      >
        {t(keys.bridge)}
      </NavLink>
    </Box>
  );
}
