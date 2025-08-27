import { uid } from 'react-uid';
import { Box, Divider } from '@mui/material';

import { OTokenCategory, OTokenProtocol } from 'modules/common/types';
import { useIsMDUp } from 'modules/themes';

import { Protocol } from '../Protocol';
import { TokenCategoryFilter } from '../TokenCategoryFilter/TokenCategoryFilter';
import { SidebarSection } from './SidebarSection';
import { useSidebarStyles } from './useSidebarStyles';

const tokenCategories = Object.values(OTokenCategory);

const DISABLED_CATEGORIES = [OTokenCategory.stablecoin];

export function Sidebar(): JSX.Element {
  const { classes } = useSidebarStyles();
  const isMdUp = useIsMDUp();

  const renderProtocols = () => (
    <Box display="grid" gap={0.5} mb={2}>
      <Protocol protocol={OTokenProtocol.eigenlayer} />

      <Protocol protocol={OTokenProtocol.symbiotic} />
    </Box>
  );

  return (
    <div className={classes.root}>
      {isMdUp ? (
        tokenCategories.map(category => (
          <SidebarSection
            key={uid(category)}
            category={category}
            disabled={DISABLED_CATEGORIES.includes(category)}
          >
            {renderProtocols()}
          </SidebarSection>
        ))
      ) : (
        <>
          <TokenCategoryFilter
            categories={tokenCategories}
            disabledCategories={DISABLED_CATEGORIES}
          />

          {renderProtocols()}

          <Divider />
        </>
      )}
    </div>
  );
}
