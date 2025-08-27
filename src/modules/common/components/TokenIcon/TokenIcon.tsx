import { FC } from 'react';
import { Box, BoxProps } from '@mui/material';

import { ReactComponent as AnkrETHIcon } from 'assets/icons/ankrETH.svg';
import { ReactComponent as CbETHIcon } from 'assets/icons/cbETH.svg';
import { ReactComponent as DAIIcon } from 'assets/icons/dai.svg';
import { ReactComponent as EigenIcon } from 'assets/icons/eigen.svg';
import { ReactComponent as ETHIcon } from 'assets/icons/ETH-icon.svg';
import { ReactComponent as ETHxIcon } from 'assets/icons/ETHx.svg';
import { ReactComponent as InankrETHIcon } from 'assets/icons/inankrETH.svg';
import { ReactComponent as IncbETHIcon } from 'assets/icons/incbETH.svg';
import { ReactComponent as inEigenIcon } from 'assets/icons/inEIGEN.svg';
import { ReactComponent as inETHIcon } from 'assets/icons/inETH.svg';
import { ReactComponent as InETHxIcon } from 'assets/icons/inETHx.svg';
import { ReactComponent as InlsETHIcon } from 'assets/icons/inlsETH.svg';
import { ReactComponent as InmETHIcon } from 'assets/icons/inmETH.svg';
import { ReactComponent as InoETHIcon } from 'assets/icons/inoETH.svg';
import { ReactComponent as InosETHIcon } from 'assets/icons/inosETH.svg';
import { ReactComponent as InrETHIcon } from 'assets/icons/inrETH-icon.svg';
import { ReactComponent as InSFraxIcon } from 'assets/icons/insFRAX.svg';
import { ReactComponent as InsfrxETHIcon } from 'assets/icons/insfrxETH.svg';
import { ReactComponent as InSlisBnbIcon } from 'assets/icons/inslisBNB.svg';
import { ReactComponent as InstETHIcon } from 'assets/icons/instETH-icon.svg';
import { ReactComponent as InswETHIcon } from 'assets/icons/inswETH.svg';
import { ReactComponent as InTBtcIcon } from 'assets/icons/intBTC.svg';
import { ReactComponent as InwbETHIcon } from 'assets/icons/inwbETH.svg';
import { ReactComponent as InWSTETHIcon } from 'assets/icons/inwstETHs.svg';
import { ReactComponent as LsETHIcon } from 'assets/icons/lsETH.svg';
import { ReactComponent as METHIcon } from 'assets/icons/mETH.svg';
import { ReactComponent as OETHIcon } from 'assets/icons/oETH.svg';
import { ReactComponent as OsETHIcon } from 'assets/icons/osETH.svg';
import { ReactComponent as RETHIcon } from 'assets/icons/rETH-icon.svg';
import { ReactComponent as SFraxIcon } from 'assets/icons/sFRAX.svg';
import { ReactComponent as SfrxETHIcon } from 'assets/icons/sfrxETH.svg';
import { ReactComponent as SlisBnbIcon } from 'assets/icons/slisBNB.svg';
import { ReactComponent as StETHIcon } from 'assets/icons/stETH-icon.svg';
import { ReactComponent as SwETHIcon } from 'assets/icons/swETH.svg';
import { ReactComponent as TBtcIcon } from 'assets/icons/tBTC.svg';
import { ReactComponent as USDCIcon } from 'assets/icons/usdc.svg';
import { ReactComponent as USDTIcon } from 'assets/icons/usdt.svg';
import { ReactComponent as WBETHIcon } from 'assets/icons/wBETH.svg';
import { ReactComponent as WETHIcon } from 'assets/icons/wETH.svg';
import { ReactComponent as WOTETHIcon } from 'assets/icons/woETH.svg';
import { ReactComponent as WSTETHIcon } from 'assets/icons/wstETH.svg';
import {
  OExtraTokenToRestake,
  OInceptionToken,
  OTokenToRestake,
  TExtraTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';

type TokenName = TInceptionToken | TTokenToRestake | TExtraTokenToRestake;

interface IWithClassName {
  className?: string;
}

interface ITokenIconProps extends IWithClassName {
  token: TokenName;
  sx?: BoxProps['sx'];
}

export function TokenIcon({
  token,
  sx,
  ...restProps
}: ITokenIconProps): JSX.Element {
  const tokenIcon = getTokenIcon(token);

  return (
    <Box
      sx={{ width: '1em', height: '1em', ...sx }}
      {...restProps}
      component={tokenIcon}
    />
  );
}

function getTokenIcon(token: TokenName): FC {
  switch (token) {
    case OTokenToRestake.stETH:
      return StETHIcon;
    case OInceptionToken.instETH:
      return InstETHIcon;

    case OTokenToRestake.rETH:
      return RETHIcon;
    case OInceptionToken.inrETH:
      return InrETHIcon;

    case OTokenToRestake.ankrETH:
      return AnkrETHIcon;
    case OInceptionToken.inankrETH:
      return InankrETHIcon;

    case OTokenToRestake.cbETH:
      return CbETHIcon;
    case OInceptionToken.incbETH:
      return IncbETHIcon;

    case OTokenToRestake.wBETH:
      return WBETHIcon;
    case OInceptionToken.inwbETH:
      return InwbETHIcon;

    case OTokenToRestake.oETH:
      return OETHIcon;
    case OInceptionToken.inoETH:
      return InoETHIcon;

    case OTokenToRestake.osETH:
      return OsETHIcon;
    case OInceptionToken.inosETH:
      return InosETHIcon;

    case OTokenToRestake.swETH:
      return SwETHIcon;
    case OInceptionToken.inswETH:
      return InswETHIcon;

    case OTokenToRestake.ETHx:
      return ETHxIcon;
    case OInceptionToken.inETHx:
      return InETHxIcon;

    case OTokenToRestake.sfrxETH:
      return SfrxETHIcon;
    case OInceptionToken.insfrxETH:
      return InsfrxETHIcon;

    case OTokenToRestake.mETH:
      return METHIcon;
    case OInceptionToken.inmETH:
      return InmETHIcon;

    case OTokenToRestake.lsETH:
      return LsETHIcon;
    case OInceptionToken.inlsETH:
      return InlsETHIcon;

    case OInceptionToken.inETH:
      return inETHIcon;

    case OTokenToRestake.EIGEN:
      return EigenIcon;

    case OInceptionToken.inEIGEN:
      return inEigenIcon;

    case OTokenToRestake.slisBNB:
      return SlisBnbIcon;

    case OInceptionToken.inslisBNB:
      return InSlisBnbIcon;

    case OTokenToRestake.tBTC:
      return TBtcIcon;

    case OInceptionToken.intBTC:
      return InTBtcIcon;

    case OTokenToRestake.sFRAX:
      return SFraxIcon;

    case OInceptionToken.insFRAX:
      return InSFraxIcon;

    case OExtraTokenToRestake.DAI:
      return DAIIcon;

    case OExtraTokenToRestake.USDC:
      return USDCIcon;

    case OExtraTokenToRestake.USDT:
      return USDTIcon;

    case OTokenToRestake.wstETH:
      return WSTETHIcon;

    case OInceptionToken.inwstETHs:
      return InWSTETHIcon;

    case OExtraTokenToRestake.woETH:
      return WOTETHIcon;

    case OExtraTokenToRestake.wETH:
      return WETHIcon;

    case OTokenToRestake.ETH:
    default:
      return ETHIcon;
  }
}
