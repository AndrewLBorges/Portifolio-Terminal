import { forwardRef, useState } from 'react';
import { formatPrompt } from '../../core/prompt';
import { Cursor, Input, InputArea, Line, Mirror, Prompt } from './styles';
import { ICommandLine } from './types';

// The input itself is transparent. The mirror behind it draws the text and the
// cursor, and its height makes long commands wrap.
const CommandLine = forwardRef<HTMLTextAreaElement, ICommandLine>(
  ({ currentDirectory, command, onCommandChange, onKeyDown }, ref) => {
    // Remembers which command the caret belongs to: when the command is
    // replaced (history, autocomplete) the caret goes to the end.
    const [caret, setCaret] = useState({ command, position: 0 });
    const position =
      caret.command === command ? caret.position : command.length;

    return (
      <Line>
        <Prompt>{formatPrompt(currentDirectory)}</Prompt>
        <InputArea>
          <Mirror aria-hidden="true">
            {command.slice(0, position)}
            <Cursor>{command[position] ?? ' '}</Cursor>
            {command.slice(position + 1)}
          </Mirror>
          <Input
            ref={ref}
            rows={1}
            aria-label="Terminal input"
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
            autoFocus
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
