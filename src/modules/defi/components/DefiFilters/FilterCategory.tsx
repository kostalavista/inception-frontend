import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';

import {
  ChipFilter,
  ChipFilterItem,
  ChipFilterReset,
} from 'modules/common/components/ChipFilter';
import { TokenCategoryIcon } from 'modules/common/components/TokenCategoryIcon';
import { OTokenCategory, TTokenCategory } from 'modules/common/types';
import { getTokenCategoryName } from 'modules/common/utils/getTokenCategoryName';
import {
  selectDeFiFilters,
  setFilterCategories,
} from 'modules/defi/store/defiFilters';
import { useTranslation } from 'modules/i18n';
import { useIsMDUp } from 'modules/themes';

import { translation } from './translation';
import { useDefiFiltersStyles } from './useDefiFiltersStyles';

export function FilterCategory(): JSX.Element {
  const { classes } = useDefiFiltersStyles();
  const { t, keys } = useTranslation(translation);
  const dispatch = useDispatch();
  const { filterCategories } = useSelector(selectDeFiFilters);

  const isMdUp = useIsMDUp();

  const handleChange = (value: TTokenCategory[]) =>
    dispatch(setFilterCategories(value));

  return (
    <ChipFilter
      className={classes.filterCategory}
      size={isMdUp ? 'medium' : 'big'}
      value={filterCategories}
      variant={isMdUp ? 'horizontal' : 'vertical'}
      onChange={handleChange}
    >
      <ChipFilterReset className={classes.hideMobile} label={t(keys.all)} />

      {Object.values(OTokenCategory).map(category => (
        <ChipFilterItem
          key={uid(category)}
          icon={<TokenCategoryIcon category={category} />}
          label={getTokenCategoryName(
            category,
            !isMdUp && category === OTokenCategory.stablecoin,
          )}
          value={category}
        />
      ))}
    </ChipFilter>
  );
}
