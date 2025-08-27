import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';
import { Box } from '@mui/material';

import {
  ChipFilter,
  ChipFilterItem,
} from 'modules/common/components/ChipFilter';
import { TokenCategoryIcon } from 'modules/common/components/TokenCategoryIcon';
import { OTokenCategory, TTokenCategory } from 'modules/common/types';
import { getTokenCategoryName } from 'modules/common/utils/getTokenCategoryName';
import { selectAppMode, setTokenCategory } from 'modules/layout/store/appMode';

interface ITokenCategoryFilterProps {
  categories: TTokenCategory[];
  disabledCategories?: TTokenCategory[];
}

export function TokenCategoryFilter({
  categories,
  disabledCategories = [],
}: ITokenCategoryFilterProps): JSX.Element {
  const { tokenCategory } = useSelector(selectAppMode);
  const dispatch = useDispatch();

  const handleCategoryChange = (value: TTokenCategory[]) => {
    const [, category] = value;

    if (!category) return;

    dispatch(setTokenCategory(category));
  };

  return (
    <Box
      component={ChipFilter}
      size="big"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
      }}
      value={[tokenCategory]}
      variant="vertical"
      onChange={handleCategoryChange}
    >
      {categories.map(category => (
        <ChipFilterItem
          key={uid(category)}
          disabled={disabledCategories.includes(category)}
          icon={<TokenCategoryIcon category={category} />}
          label={getTokenCategoryName(
            category,
            category === OTokenCategory.stablecoin,
          )}
          value={category}
        />
      ))}
    </Box>
  );
}
