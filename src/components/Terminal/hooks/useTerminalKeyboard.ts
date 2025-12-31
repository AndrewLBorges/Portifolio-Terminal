import { useEffect } from 'react';

type KeyboardHandlers = {
  onEnter: () => void;
  onClear: () => void;
  onAutocomplete: (currentValue: string) => void;
  getCurrentValue: () => string;
};

export function useTerminalKeyboard({
  onEnter,
  onClear,
  onAutocomplete,
  getCurrentValue,
}: KeyboardHandlers) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        onEnter();
      }

      if (event.ctrlKey && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        onClear();
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        onAutocomplete(getCurrentValue());
      }
    };

    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onEnter, onClear, onAutocomplete, getCurrentValue]);
}
