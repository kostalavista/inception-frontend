import { PropsWithChildren } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from '@mui/material';

import { TokenCategoryIcon } from 'modules/common/components/TokenCategoryIcon';
import { TTokenCategory } from 'modules/common/types';
import { getTokenCategoryName } from 'modules/common/utils/getTokenCategoryName';
import { selectAppMode, setTokenCategory } from 'modules/layout/store/appMode';

import { ComingSoonBadge } from '../ComingSoonBadge';
import { useSidebarStyles } from './useSidebarStyles';

interface ISidebarSectionProps {
  category: TTokenCategory;
  disabled?: boolean;
}

export function SidebarSection({
  category,
  disabled,
  children,
}: PropsWithChildren<ISidebarSectionProps>): JSX.Element {
  const { classes } = useSidebarStyles();
  const dispatch = useDispatch();

  const { tokenCategory } = useSelector(selectAppMode);

  const isExpanded = tokenCategory === category;

  const handleChange = () => {
    dispatch(setTokenCategory(category));
  };

  return (
    <Accordion
      disableGutters
      className={classes.section}
      disabled={disabled}
      expanded={isExpanded}
      onChange={handleChange}
    >
      <AccordionSummary
        classes={{
          root: classes.sectionSummary,
          content: classes.sectionSummaryContent,
        }}
      >
        <TokenCategoryIcon
          category={category}
          className={classes.sectionIcon}
        />

        <Typography className={classes.sectionTitle}>
          {getTokenCategoryName(category)}
        </Typography>

        {disabled && <ComingSoonBadge sx={{ alignSelf: 'flex-start' }} />}
      </AccordionSummary>

      <AccordionDetails className={classes.sectionDetails}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
}
