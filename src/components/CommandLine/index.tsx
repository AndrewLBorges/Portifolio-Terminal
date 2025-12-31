import { Cursor, Input } from './styles';
import { ICommandLine } from './types';

const CommandLine = ({
  currentDirectory,
  command,
  inputWidth,
  handleInputChange,
}: ICommandLine) => {
  if (currentDirectory.trim().length > 0) {
    currentDirectory = `/${currentDirectory}`;
  }

  return (
    <Cursor>
      {`portifolio@andrew:~${currentDirectory}$`}
      <Input
        style={{ width: inputWidth + 'ch' }}
        value={command}
        onChange={handleInputChange}
        autoFocus
      />
    </Cursor>
  );
};

export default CommandLine;
