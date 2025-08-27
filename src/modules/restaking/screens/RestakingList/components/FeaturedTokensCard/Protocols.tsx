import { uid } from 'react-uid';

import { TokenProtocolIcon } from 'modules/common/components/TokenProtocolIcon';
import { Tooltip } from 'modules/common/components/Tooltip';
import { TTokenProtocol } from 'modules/common/types';
import { getTokenProtocolName } from 'modules/common/utils/getTokenProtocolName';

import { useFeaturedTokensCardStyles } from './useFeaturedTokensCardStyles';

interface IProtocolsProps {
  protocols: TTokenProtocol[];
}

export function Protocols({ protocols }: IProtocolsProps): JSX.Element {
  const { classes } = useFeaturedTokensCardStyles();

  return (
    <div className={classes.protocols}>
      {protocols.map(protocol => (
        <Tooltip key={uid(protocol)} title={getTokenProtocolName(protocol)}>
          <TokenProtocolIcon
            className={classes.tokenProtocolIcon}
            protocol={protocol}
          />
        </Tooltip>
      ))}
    </div>
  );
}
