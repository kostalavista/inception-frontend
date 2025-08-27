import { makeStyles } from 'tss-react/mui';

export const useUnstakingMethodStyles = makeStyles()(theme => ({
  group: {
    display: 'grid',
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(1.25),

    [theme.breakpoints.up('md')]: {
      marginTop: theme.spacing(2),
      gridTemplateColumns: '1fr 1fr',
      gap: theme.spacing(2.5),
    },
  },
  item: {
    margin: 0,
    padding: theme.spacing(1, 3, 2),
    borderRadius: 24,
    border: `1px solid ${theme.palette.grey[200]}`,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row-reverse',
  },
  itemRadio: {
    padding: theme.spacing(0.25, 0),
  },
  itemChecked: {
    backgroundColor: theme.palette.customGrey[300],
  },
  itemTitle: {
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
    gap: theme.spacing(0.5),
  },
  list: {
    margin: 0,
    paddingLeft: theme.spacing(2.5),
    display: 'grid',
    fontSize: theme.typography.pxToRem(12),
    gap: theme.spacing(0.25),
  },
  listLarge: {
    gap: theme.spacing(1),
  },
  listItem: {
    color: theme.palette.text.secondary,

    '&::marker': {
      fontSize: theme.typography.pxToRem(18),
      lineHeight: theme.typography.pxToRem(6),
    },
  },
  value: {
    display: 'inline-flex',
    color: theme.palette.text.primary,
    fontWeight: 500,
    lineHeight: theme.spacing(2.5),
  },
}));
