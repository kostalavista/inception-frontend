import { useProtocolCellStyles } from './useProtocolCellStyles';

interface IProtocolCellProps {
  img: string;
  name: string;
}

export function ProtocolCell({ img, name }: IProtocolCellProps): JSX.Element {
  const { classes } = useProtocolCellStyles();

  return (
    <div className={classes.root}>
      <img alt={name} className={classes.img} src={img} />
    </div>
  );
}
