import { useState } from 'react';
import { uid } from 'react-uid';
import { Box } from '@mui/material';
import { OTPInput } from 'input-otp';

import { Spinner } from 'modules/common/components/Spinner';

import { ReactComponent as ArrowIcon } from './assets/arrow.svg';
import { CodeInputSlot } from './CodeInputSlot';
import { useCodeInputStyles } from './useCodeInputStyles';

const CODE_LENGTH = 6;

interface ICodeInputProps {
  onSubmit: (code: string) => void;
  isLoading?: boolean;
  error?: string;
}

export function CodeInput({
  onSubmit,
  error,
  isLoading,
}: ICodeInputProps): JSX.Element {
  const [value, setValue] = useState('');
  const [completed, setCompleted] = useState(false);
  const { classes, cx } = useCodeInputStyles();

  const handleChange = (newValue: string) => {
    setValue(newValue);
    setCompleted(newValue.length === CODE_LENGTH);
  };

  const handleFinish = () => {
    onSubmit(value);
  };

  return (
    <div className={cx(classes.root, { [classes.invalid]: !!error })}>
      {error && <div className={classes.error}>{error}</div>}

      <OTPInput
        containerClassName={classes.inputBox}
        inputMode="text"
        maxLength={6}
        render={({ slots }) => (
          <>
            {slots.map(slot => (
              <CodeInputSlot key={uid(slot)} {...slot} />
            ))}
          </>
        )}
        spellCheck="false"
        value={value}
        onChange={handleChange}
      />

      <button
        className={classes.button}
        disabled={!completed || isLoading}
        type="submit"
        onClick={handleFinish}
      >
        <span className={classes.buttonContent}>
          {isLoading ? (
            <Spinner size={20} />
          ) : (
            <Box component={ArrowIcon} maxWidth="50%" />
          )}
        </span>
      </button>
    </div>
  );
}
