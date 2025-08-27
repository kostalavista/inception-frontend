import { SlotProps } from 'input-otp';

import { useCodeInputStyles } from './useCodeInputStyles';

export function CodeInputSlot({ char, hasFakeCaret }: SlotProps): JSX.Element {
  const { classes, cx } = useCodeInputStyles();

  return (
    <div className={classes.slot}>
      {char ? (
        <span>{char}</span>
      ) : (
        <span
          className={cx(classes.slotCaret, {
            [classes.slotCaretActive]: hasFakeCaret,
          })}
        />
      )}
    </div>
  );
}
