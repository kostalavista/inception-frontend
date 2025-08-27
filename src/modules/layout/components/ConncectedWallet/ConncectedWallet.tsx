import { useMemo, useState } from 'react';
import CopyToClipboard from 'react-copy-to-clipboard';
import { Button, ButtonBase, ClickAwayListener } from '@mui/material';

import { ReactComponent as CopyIcon } from 'assets/icons/copy-icon.svg';
import { ReactComponent as SuccessIcon } from 'assets/icons/success-icon.svg';
import { Tooltip } from 'modules/common/components/Tooltip';
import { useCopyClick } from 'modules/common/hooks/useCopyClick';
import { getShortAddr } from 'modules/common/utils/getShortAddr';
import { useTranslation } from 'modules/i18n';

import { ReactComponent as AngleDownIcon } from './assets/angle-down.svg';
import { translation } from './translation';
import { useConncectedWalletStyles } from './useConncectedWalletStyles';

interface IConncectedWalletProps {
  address?: string;
  iconSlot?: JSX.Element;
  walletName?: string;
  onDisconnectClick?: () => void;
}

export function ConncectedWallet({
  address = '',
  iconSlot,
  walletName,
  onDisconnectClick,
}: IConncectedWalletProps): JSX.Element {
  const { classes, cx } = useConncectedWalletStyles();
  const { isCopied, handleCopy } = useCopyClick();
  const shortAddr = useMemo(() => getShortAddr(address), [address]);
  const longAddr = useMemo(() => getShortAddr(address, 7), [address]);
  const [open, setOpen] = useState(false);
  const { t, keys } = useTranslation(translation);

  const handleTooltipClose = () => {
    setOpen(false);
  };

  const handleTooltipOpen = () => {
    setOpen(true);
  };

  const tooltipContent = (
    <>
      <CopyToClipboard text={address} onCopy={handleCopy}>
        <ButtonBase
          className={classes.copyButton}
          title={isCopied ? t(keys.copied) : t(keys.copy)}
        >
          {longAddr}

          {isCopied ? (
            <SuccessIcon className={classes.copyIcon} />
          ) : (
            <CopyIcon className={classes.copyIcon} />
          )}
        </ButtonBase>
      </CopyToClipboard>

      <Button
        fullWidth
        className={classes.disconnectButton}
        color="secondary"
        variant="contained"
        onClick={onDisconnectClick}
      >
        {t(keys.disconnect)}
      </Button>
    </>
  );

  return (
    <ClickAwayListener onClickAway={handleTooltipClose}>
      <div>
        <Tooltip
          disableFocusListener
          disableHoverListener
          disableTouchListener
          arrow={false}
          classes={{ tooltip: classes.tooltipBox, arrow: classes.tooltipArrow }}
          open={open}
          PopperProps={{ disablePortal: true }}
          title={tooltipContent}
          variant="light"
          onClose={handleTooltipClose}
        >
          <Button
            fullWidth
            className={cx(classes.root, open && classes.active)}
            onClick={handleTooltipOpen}
          >
            {iconSlot && (
              <i className={classes.walletIcon} title={walletName}>
                {iconSlot}
              </i>
            )}

            {shortAddr}

            <AngleDownIcon className={classes.angleDownIcon} />
          </Button>
        </Tooltip>
      </div>
    </ClickAwayListener>
  );
}
