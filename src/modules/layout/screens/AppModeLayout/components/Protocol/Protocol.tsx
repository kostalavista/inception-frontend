import { useDispatch, useSelector } from 'react-redux';

import { TokenProtocolIcon } from 'modules/common/components/TokenProtocolIcon';
import { TTokenProtocol } from 'modules/common/types';
import { getTokenProtocolName } from 'modules/common/utils/getTokenProtocolName';
import { useTranslation } from 'modules/i18n';
import { selectAppMode, setProtocol } from 'modules/layout/store/appMode';

import { ComingSoonBadge } from '../ComingSoonBadge';
import { translation } from './translation';
import { useProtocolStyles } from './useProtocolStyles';

interface IProtocolProps {
  protocol: TTokenProtocol;
  disabled?: boolean;
}

export function Protocol({ protocol, disabled }: IProtocolProps): JSX.Element {
  const { classes, cx } = useProtocolStyles();
  const { t, keys } = useTranslation(translation);
  const dispatch = useDispatch();

  const appMode = useSelector(selectAppMode);

  const isActive = appMode.protocol === protocol;

  const handleClick = () => {
    dispatch(setProtocol(protocol));
  };

  return (
    <button
      className={cx(classes.root, { [classes.active]: isActive })}
      disabled={disabled}
      type="button"
      onClick={handleClick}
    >
      <TokenProtocolIcon
        protocol={protocol}
        sx={{ fontSize: t => t.typography.pxToRem(24) }}
      />

      <span>{t(keys.title, { protocol: getTokenProtocolName(protocol) })}</span>

      {disabled && <ComingSoonBadge sx={{ alignSelf: 'flex-start' }} />}
    </button>
  );
}
