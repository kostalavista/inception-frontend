import { Dialog, DialogProps } from '@mui/material';

import { CloseButton } from '../CloseButton';
import { useModalStyles } from './useModalStyles';

export interface IModalProps extends DialogProps {
  isHiddenCloseBtn?: boolean;
  onClose?: () => void;
}

/**
 * Customized MUI Dialog component
 */
export function Modal({
  children,
  classes: dialogClasses,
  className,
  isHiddenCloseBtn = false,
  PaperProps,
  onClose,
  ...restDialogProps
}: IModalProps): JSX.Element {
  const { classes, cx } = useModalStyles();

  return (
    <Dialog
      {...restDialogProps}
      fullWidth
      classes={{ ...dialogClasses }}
      className={cx(classes.root, className)}
      PaperProps={{
        ...PaperProps,
        square: false,
        variant: 'elevation',
        elevation: 0,
      }}
      scroll="body"
      onClose={onClose}
    >
      {!isHiddenCloseBtn && (
        <div className={classes.header}>
          <CloseButton onClick={onClose} />
        </div>
      )}

      {children}
    </Dialog>
  );
}
