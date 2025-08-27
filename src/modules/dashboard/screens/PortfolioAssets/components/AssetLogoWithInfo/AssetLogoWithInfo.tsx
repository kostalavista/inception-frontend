import React from 'react';
import { Typography } from '@mui/material';

import { useAssetLogoWithInfoStyles } from './useAssetLogoWithInfoStyles';

interface IAssetLogoWithInfoProps {
  fullTitle: string;
  iconSlot: JSX.Element;
  menuSlot?: JSX.Element;
  tokenName: string;
  chainIconSlot?: JSX.Element;
}

export function AssetLogoWithInfo({
  fullTitle,
  iconSlot,
  menuSlot,
  tokenName,
  chainIconSlot,
}: IAssetLogoWithInfoProps): JSX.Element {
  const { classes } = useAssetLogoWithInfoStyles();

  return (
    <div className={classes.root}>
      <div>
        <Typography className={classes.fullTitle}>
          {fullTitle}

          {menuSlot && <span className={classes.menuDesktop}>{menuSlot}</span>}
        </Typography>

        <Typography className={classes.tokenName}>{tokenName}</Typography>
      </div>

      <div className={classes.iconBox}>
        <i className={classes.icon}>{iconSlot}</i>

        <i className={classes.chainIcon}>{chainIconSlot}</i>
      </div>

      {menuSlot && <div className={classes.menuMobile}>{menuSlot}</div>}
    </div>
  );
}
