import { accordionClasses } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useSidebarStyles = makeStyles()(theme => ({
  root: {
    flexGrow: 1,

    [theme.breakpoints.down('md')]: {
      display: 'grid',
      gap: theme.spacing(2),
    },

    [theme.breakpoints.up('md')]: {
      maxWidth: 428,
    },
  },

  section: {
    width: '100%',
    margin: 0,
    background: 'transparent',

    '&&': {
      borderRadius: 0,
    },

    [`&.${accordionClasses.expanded}`]: {
      '&:before': {
        opacity: 1,
      },
    },

    [`&.${accordionClasses.disabled}`]: {
      background: 'unset',
    },
  },
  sectionSummary: {
    minHeight: 'auto',
    padding: 0,

    [`.${accordionClasses.expanded} &`]: {
      minHeight: 'auto',
    },

    [`.${accordionClasses.disabled} &`]: {
      opacity: 1,
    },

    [`&.Mui-focusVisible`]: {
      background: 'unset',
    },
  },
  sectionSummaryContent: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    margin: theme.spacing(2, 0),
  },
  sectionDetails: {
    padding: 0,
  },
  sectionIcon: {
    fontSize: theme.typography.pxToRem(48),
  },
  sectionTitle: {
    fontSize: theme.typography.pxToRem(20),
    fontWeight: 600,
  },
  chipGroup: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
  },
}));
