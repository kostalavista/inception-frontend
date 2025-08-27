import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { EEthereumNetworkId } from '@ankr.com/provider';

import { getNativeToken, OInceptionToken, TInceptionToken } from 'modules/api';
import { getEthConfig } from 'modules/common/ethConfig';
import { availableTokens } from 'modules/common/featureConfig';
import { defiRouteConfig } from 'modules/defi/getDefiRoutes';

import { setFilterLrt, setFilterNetworks } from '../store/defiFilters';

export function useValidateParams(): void {
  const { token, chainId } = defiRouteConfig.defi.useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (validateChainId(chainId)) {
      dispatch(setFilterNetworks([+chainId]));
    }

    if (validateToken(token)) {
      dispatch(setFilterLrt([token]));
    }
  }, [token, chainId, dispatch]);
}

function validateToken(token?: string): token is TInceptionToken {
  if (!(token && token in OInceptionToken)) {
    return false;
  }

  const nativeToken = getNativeToken(token as TInceptionToken);
  return availableTokens[nativeToken];
}

function validateChainId(chainId?: string): chainId is string {
  const availableNetworks = Object.keys(getEthConfig()).map(
    Number,
  ) as EEthereumNetworkId[];

  return chainId ? availableNetworks.includes(+chainId) : false;
}
