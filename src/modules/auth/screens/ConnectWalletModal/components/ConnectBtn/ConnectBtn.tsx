import { Button } from 'modules/common/components/Button';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useConnectBtnStyles } from './useConnectBtnStyles';

export interface IConnectBtnProps {
  title: string;
  iconSlot?: JSX.Element;
  isDisabled?: boolean;
  isMobile?: boolean;
  link?: string;
  withInstallLabel?: boolean;
  onClick?: () => void;
}

export function ConnectBtn({
  title,
  iconSlot,
  isDisabled,
  link,
  withInstallLabel,
  onClick,
}: IConnectBtnProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes, cx } = useConnectBtnStyles();

  const props = link
    ? {
        component: 'a',
        href: link,
        target: '_blank',
        rel: 'noreferrer',
      }
    : {
        component: 'button',
        onClick,
      };

  return (
    <Button
      {...props}
      fullWidth
      className={cx(classes.root, {
        [classes.withInstall]: withInstallLabel,
      })}
      data-install={withInstallLabel}
      disabled={isDisabled}
      variant="outlined"
    >
      {title}

      {withInstallLabel && (
        <span className={classes.install}>{t(keys.install)}</span>
      )}

      <i className={cx(classes.icon, isDisabled && classes.iconDisabled)}>
        {iconSlot}
      </i>
    </Button>
  );
}
