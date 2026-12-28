import { forwardRef, useState } from 'react';
import Prompt from '../Prompt';
import { isTouchScreen } from '../touch';
import { Cursor, Input, InputArea, Line, Mirror } from './styles';
import { ICommandLine } from './types';

// The input itself is transparent. The mirror behind it draws the text and the
// cursor, and its height makes long commands wrap.
const CommandLine = forwardRef<HTMLTextAreaElement, ICommandLine>(
  ({ label, currentDirectory, command, onCommandChange, onKeyDown }, ref) => {
    // Remembers which command the caret belongs to: when the command is
    // replaced (history, autocomplete) the caret goes to the end.
    const [caret, setCaret] = useState({ command, position: 0 });
    const position =
      caret.command === command ? caret.position : command.length;

    return (
      <Line>
        <Prompt currentDirectory={currentDirectory} />
        <InputArea>
          <Mirror aria-hidden="true">
            {command.slice(0, position)}
            <Cursor>{command[position] ?? ' '}</Cursor>
            {command.slice(position + 1)}
          </Mirror>
          <Input
            ref={ref}
            rows={1}
            aria-label={label}
            value={command}
            onChange={({ target }) => {
              const value = target.value.replace(/[\r\n]+/g, ' ');
              setCaret({ command: value, position: target.selectionStart });
              onCommandChange(value);
            }}
            onSelect={({ currentTarget }) =>
              setCaret({
                command: currentTarget.value,
                position: currentTarget.selectionStart,
              })
            }
            onKeyDown={onKeyDown}
            // On touch screens the next tap anywhere would open the keyboard
            autoFocus={!isTouchScreen()}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
          />
        </InputArea>
      </Line>
    );
  }
);

CommandLine.displayName = 'CommandLine';

export default CommandLine;
