import { EEthereumNetworkId } from '@ankr.com/provider';
import { Link, LinkProps } from '@mui/material';

import { ReactComponent as EternalLinkMiniIcon } from 'assets/icons/external-link-mini-icon.svg';
import { getTokenAddress, TInceptionToken } from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { getTxLinkByNetwork } from '../../utils/getTxLinkByNetwork';
import { translation } from './translation';
import { useLstExternalLinkStyles } from './useLstExternalLinkStyles';

interface ILstLinkProps extends LinkProps {
  token: TInceptionToken;
  chainId?: EEthereumNetworkId;
}

export function LstExternalLink({
  token,
  chainId = ETH_NETWORK_BY_ENV,
  ...restProps
}: ILstLinkProps): JSX.Element | null {
  const { t, keys } = useTranslation(translation);
  const { classes } = useLstExternalLinkStyles();

  const address = getTokenAddress(chainId, token);
  const explorerLink = getTxLinkByNetwork(address, chainId, 'token');

  if (!explorerLink) return null;

  return (
    <Link
      className={classes.root}
      href={explorerLink}
      rel="noreferrer"
      target="_blank"
      {...restProps}
    >
      {t(keys.title, { token })}

      <EternalLinkMiniIcon className={classes.icon} />
    </Link>
  );
}
