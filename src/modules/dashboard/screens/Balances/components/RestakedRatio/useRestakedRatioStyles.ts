import { makeStyles } from 'tss-react/mui';

import { getContainerQuery } from 'modules/common/utils/styles/getContainerQuery';

const containerName = 'RestakedRatio';

export const useRestakedRatioStyles = makeStyles<{
  percent: number;
}>()((theme, { percent }) => ({
  root: {
    containerName,
    containerType: 'inline-size',
  },

  progress: {
    display: 'flex',
    height: 8,
    borderRadius: 6,
    marginBottom: theme.spacing(1.5),
  },

  line: {
    height: '100%',
    borderRadius: 'inherit',
    transition: 'transform 0.2s',
    minWidth: 8,
  },

  lineActive: {
    flexShrink: 0,
    width: `${percent}%`,
    backgroundColor: theme.palette.common.white,
    marginRight: theme.spacing(1),
  },

  lineHovered: {
    transform: 'scaleY(1.5)',
  },

  noMargin: {
    margin: 0,
  },

  lineRest: {
    flexGrow: 1,
    backgroundColor: theme.palette.customGrey[900],
  },

  footer: {
    flexWrap: 'wrap',
    gap: theme.spacing(1),

    [theme.breakpoints.up('md')]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  },

  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),

    [getContainerQuery(containerName, 410)]: {
      gap: theme.spacing(2),
      flexDirection: 'row',
    },
  },

  infoItem: {
    display: 'flex',
    alignItems: 'center',
    color: theme.palette.customGrey[500],
    fontSize: theme.typography.pxToRem(15),
    lineHeight: 1.1,
  },

  infoItemIcon: {
    width: 14,
    height: 14,
    borderRadius: 5,
    marginRight: theme.spacing(0.5),
    backgroundColor: theme.palette.customGrey[900],
    transition: 'transform 0.2s',
  },

  infoItemIconWhite: {
    backgroundColor: theme.palette.common.white,
  },

  infoItemIconBig: {
    transform: 'scale(1.3)',
  },
}));
