import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, SxProps, Theme } from '@mui/material';

import ArbitrumIcon from './assets/arbitrum.svg';
import BaseIcon from './assets/base.svg';
import BlastIcon from './assets/blast.svg';
import ETHIcon from './assets/ethereum.svg';
import FraxtalIcon from './assets/fraxtal.svg';
import LineaIcon from './assets/linea.svg';
import ModeIcon from './assets/mode.svg';
import OptimismIcon from './assets/optimism.svg';
import SmartchainIcon from './assets/smartchain.svg';
import XLayerIcon from './assets/xlayer.svg';
import ZircuitIcon from './assets/zircuit.svg';

interface INetworkIconProps {
  chainId?: number;
  sx?: SxProps<Theme>;
  className?: string;
}

export function NetworkIcon({
  chainId,
  sx,
  ...restProps
}: INetworkIconProps): JSX.Element {
  const tokenIcon = getNetworkIcon(chainId);

  return (
    <Box
      sx={{ width: '1em', height: '1em', ...sx }}
      {...restProps}
      component="img"
      src={tokenIcon}
    />
  );
}

function getNetworkIcon(chainId?: number) {
  switch (chainId) {
    case EEthereumNetworkId.mainnet:
    case EEthereumNetworkId.holesky:
    case EEthereumNetworkId.sepolia:
      return ETHIcon;
    case EEthereumNetworkId.arbitrum:
    case EEthereumNetworkId.arbitrumSepoliaTestnet:
      return ArbitrumIcon;
    case EEthereumNetworkId.xlayer:
    case EEthereumNetworkId.xlayerTestnet:
      return XLayerIcon;
    case EEthereumNetworkId.blast:
    case EEthereumNetworkId.blastTestnet:
      return BlastIcon;
    case EEthereumNetworkId.linea:
      return LineaIcon;
    case EEthereumNetworkId.mode:
      return ModeIcon;
    case EEthereumNetworkId.smartchain:
    case EEthereumNetworkId.smartchainTestnet:
      return SmartchainIcon;
    case EEthereumNetworkId.optimism:
    case EEthereumNetworkId.optimismSepolia:
      return OptimismIcon;
    case EEthereumNetworkId.base:
      return BaseIcon;
    case EEthereumNetworkId.fraxtal:
      return FraxtalIcon;
    case EEthereumNetworkId.zircuitMainnet:
      return ZircuitIcon;
    default:
      return ETHIcon;
  }
}
