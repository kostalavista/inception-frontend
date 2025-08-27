import { MouseEvent, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Box, IconButton, Popover, Switch, Typography } from '@mui/material';

import { ReactComponent as ExternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import { ReactComponent as SettingsIcon } from 'assets/icons/settings.svg';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import { InputNumber } from 'modules/common/components/InputNumber';
import { ENSO_LINK } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { useSmartRouting } from '../../hooks/useSmartRouting';
import { RestakeFormValues } from '../../types';
import { ReactComponent as EnsoIcon } from './assets/enso.svg';
import { translation } from './translation';
import { useRestakeSmartRoutingPopoverStyles } from './useRestakeSmartRoutingPopoverStyles';

export function RestakeSmartRoutingPopover(): JSX.Element {
  const { classes, cx } = useRestakeSmartRoutingPopoverStyles();
  const { t, keys } = useTranslation(translation);
  const { control } = useFormContext<RestakeFormValues>();

  const [anchorEl, setAnchorEl] = useState<Element | null>();

  const handleClick = (e: MouseEvent) =>
    setAnchorEl(e.currentTarget as Element);

  const handleClose = () => setAnchorEl(null);

  const open = Boolean(anchorEl);

  // eslint-disable-next-line @typescript-eslint/unbound-method
  const { isActive, toggle } = useSmartRouting();

  return (
    <>
      <IconButton className={classes.button} onClick={handleClick}>
        <SettingsIcon />
      </IconButton>

      <Popover
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 20,
          horizontal: 'left',
        }}
        classes={{
          paper: classes.paper,
        }}
        open={open}
        onClose={handleClose}
      >
        <Box
          alignItems="center"
          display="flex"
          gap={2}
          justifyContent="space-between"
        >
          <Typography className={cx(classes.text, classes.textBig)}>
            {t(keys.txSettings)}
          </Typography>

          <Box alignItems="center" display="flex" gap={0.5}>
            <Box alignItems="center" display="flex" gap={0.125}>
              <Typography className={classes.text}>
                {t(keys.smartRouting)}
              </Typography>

              <InfoIconWithTooltip>
                {t(keys.smartRoutingTooltip)}
              </InfoIconWithTooltip>
            </Box>

            <Switch checked={isActive} size="small" onChange={toggle} />
          </Box>
        </Box>

        <Box alignItems="center" display="flex" gap={0.5}>
          <Typography className={classes.text}>{t(keys.slippage)}</Typography>

          <InfoIconWithTooltip>
            <Typography className={cx(classes.text, classes.textBig)} mb={1}>
              {t(keys.slippage)}
            </Typography>

            <Typography className={classes.text} whiteSpace="pre-wrap">
              {t(keys.splippageTooltip)}
            </Typography>
          </InfoIconWithTooltip>
        </Box>

        <Box alignItems="center" className={classes.box} display="flex" gap={1}>
          <Box
            className={cx(classes.autoBox, {
              [classes.autoBoxActive]: isActive,
            })}
            mr={5}
          >
            {t(keys.auto)}
          </Box>

          <Controller
            control={control}
            name="slippage"
            render={({ field }) => (
              <InputNumber
                className={classes.input}
                disabled={isActive}
                placeholder="0.3"
                {...field}
              />
            )}
          />

          <Typography className={cx(classes.text, classes.textBig)}>
            %
          </Typography>
        </Box>

        <Typography className={classes.text}>{t(keys.provider)}</Typography>

        <Box
          alignItems="center"
          className={classes.box}
          display="flex"
          gap={1.5}
        >
          <Typography className={classes.text}>
            {t(keys.providerText)}
          </Typography>

          <Box
            sx={{
              background: t => t.palette.background.paper,
              borderRadius: 10,
              padding: t => t.spacing(0.5, 2),
              textAlign: 'center',
            }}
          >
            <Typography className={classes.text} mb={0.5}>
              {t(keys.poweredBy)}
            </Typography>

            <Box display="flex" gap={0.5} justifyContent="center">
              <Box component={EnsoIcon} />

              <IconButton
                href={ENSO_LINK}
                rel="noreferrer"
                sx={{ padding: 0 }}
                target="_blank"
              >
                <Box
                  component={ExternalLinkIcon}
                  sx={{
                    width: 10,
                    height: 10,
                    color: t => t.palette.text.secondary,
                  }}
                />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Popover>
    </>
  );
}
