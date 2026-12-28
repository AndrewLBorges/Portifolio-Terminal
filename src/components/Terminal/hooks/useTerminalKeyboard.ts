import { KeyboardEvent } from 'react';

type KeyboardHandlers = {
  onEnter: () => void;
  onClear: () => void;
  onAutocomplete: () => void;
  onHistoryUp: () => void;
  onHistoryDown: () => void;
};

/** Returns the keydown handler for the terminal's input. */
export function useTerminalKeyboard({
  onEnter,
  onClear,
  onAutocomplete,
  onHistoryUp,
  onHistoryDown,
}: KeyboardHandlers) {
  return (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Mid-composition keys (accents, IMEs) belong to the input method
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'Enter') {
      event.preventDefault();
      onEnter();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      onHistoryUp();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      onHistoryDown();
    } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      onClear();
    } else if (
      event.key === 'Tab' &&
      !event.shiftKey &&
      event.currentTarget.value.trim()
    ) {
      // Shift+Tab, and Tab on an empty line, still move focus as usual so
      // keyboard users can leave the terminal
      event.preventDefault();
      onAutocomplete();
    }
  };
}
