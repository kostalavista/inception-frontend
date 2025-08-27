import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';
import { EEthereumNetworkId } from '@ankr.com/provider';

import {
  ChipFilter,
  ChipFilterItem,
  ChipFilterReset,
} from 'modules/common/components/ChipFilter';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { getTokenNetworksConfig } from 'modules/common/tokenNetworksConfig';
import { useTranslation } from 'modules/i18n';
import {
  selectRestakingFilters,
  setNetworks,
} from 'modules/restaking/store/restakingFilters';

import { translation } from './translation';

const chains = Array.from(
  new Set(Object.values(getTokenNetworksConfig()).flatMap(value => value)),
);

export function FilterNetwork(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const dispatch = useDispatch();
  const filters = useSelector(selectRestakingFilters);

  const handleChange = (value: EEthereumNetworkId[]) =>
    dispatch(setNetworks(value));

  return (
    <ChipFilter value={filters.networks} onChange={handleChange}>
      <ChipFilterReset label={t(keys.all)} />

      {chains.map(chainId => (
        <ChipFilterItem
          key={uid(chainId)}
          icon={<NetworkIcon chainId={chainId} />}
          label={null}
          value={chainId}
        />
      ))}
    </ChipFilter>
  );
}
