import { Cursor, Input } from './styles';
import { ICommandLine } from './types';

const CommandLine = ({
  currentDirectory,
  command,
  inputWidth,
  handleInputChange,
  onEnter,
  onClear,
  onAutocomplete,
}: ICommandLine) => {
  if (currentDirectory.trim().length > 0)
    currentDirectory = `/${currentDirectory}`;

  return (
    <Cursor>
      {`portifolio@andrew:~${currentDirectory}$`}
      <Input
        style={{ width: inputWidth + 'ch' }}
        value={command}
        onChange={handleInputChange}
        autoFocus
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onEnter();
          }

          if (e.ctrlKey && e.key.toLowerCase() === 'l') {
            e.preventDefault();
            onClear();
          }

          if (e.key === 'Tab') {
            e.preventDefault();
            onAutocomplete();
          }
        }}
      />
    </Cursor>
  );
};
export default CommandLine;
