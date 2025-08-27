import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';

import {
  ChipFilter,
  ChipFilterItem,
  ChipFilterReset,
} from 'modules/common/components/ChipFilter';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { useGetDeFiPoolsQuery } from 'modules/defi/actions/getDeFiPools';
import { getPoolsChains } from 'modules/defi/utils/getPoolsChains';
import { useTranslation } from 'modules/i18n';

import { selectDeFiFilters, setFilterNetworks } from '../../store/defiFilters';
import { translation } from './translation';

export function FilterNetworks(): JSX.Element {
  const dispatch = useDispatch();

  const { t, keys } = useTranslation(translation);

  const { data: pools = [] } = useGetDeFiPoolsQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });
  const chains = useMemo(() => getPoolsChains(pools), [pools]);
  const { filterNetworks } = useSelector(selectDeFiFilters);

  const handleSelectChange = (value: number[]) => {
    dispatch(setFilterNetworks(value));
  };

  return (
    <ChipFilter value={filterNetworks} onChange={handleSelectChange}>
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
