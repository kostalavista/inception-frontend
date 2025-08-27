import { useTxStatusStyles } from './useTxStatusStyles';

interface ITxStatusInfoRowProps {
  description: string | JSX.Element;
  title: string;
}

export function TxStatusInfoRow({
  description,
  title,
}: ITxStatusInfoRowProps): JSX.Element {
  const { classes } = useTxStatusStyles();

  return (
    <dl className={classes.infoRow}>
      <dt className={classes.infoRowTitle}>{title}</dt>

      <dd className={classes.infoRowDescr}>{description}</dd>
    </dl>
  );
}
