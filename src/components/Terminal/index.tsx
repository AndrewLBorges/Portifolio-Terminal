import { useEffect, useState } from 'react';
import { Container } from './styles';
import { output } from '../../types/output';
import HistoryLog from '../HistoryLog';
import CommandLine from '../CommandLine';
import { DirectoryType } from '../../types/directory';
import { directoryTree } from '../../data/dirTree';
import * as Constants from '../../constants/commands';
import { commandList } from '../../data/commandList';
import {
  findParentDirectory,
  getCurrentDirectory,
  subDirIsFile,
} from '../../core/filesystem';
import { commandRegistry } from '../../core/commands';
import { CommandContext } from '../../core/commandEngine';

const Terminal = () => {
  const [inputWidth, setInputWidth] = useState(0);
  const [command, setCommand] = useState('');
  const [promptHistory, setPromptHistory] = useState<string[]>([]);
  const [currentDirectory, setCurrentDirectory] = useState('');
  const [outputHistory, setOutputHistory] = useState<output[]>([]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputWidth(event.target.value.length);
    setCommand(event.target.value);
  };

  const clearInput = () => {
    setCommand('');
    setInputWidth(0);
  };

  const clearPromptHistory = () => {
    setPromptHistory([]);
    clearInput();
  };

  const clearOutputHistory = () => {
    setOutputHistory([]);
  };

  const addToPromptHistory = (newPrompt: string) => {
    setPromptHistory([...promptHistory, newPrompt]);
  };

  const updateOutput = (command: string, newOutput: string[]) => {
    setOutputHistory([
      ...outputHistory,
      {
        prompt: command,
        outputList: newOutput,
        currentDirectory:
          currentDirectory.trim().length > 0
            ? `/${currentDirectory}`
            : currentDirectory,
      },
    ]);
  };

  const autoComplete = () => {
    const [mainCommand, ...args] = command.trim().split(' ');
    const fullArgs = args.join(' ');

    const fullCommand = commandList.find((com) =>
      com.startsWith(mainCommand?.toLocaleLowerCase())
    );
    if (fullCommand && !fullArgs) {
      setCommand(fullCommand);
      return;
    }

    let directory: DirectoryType | null = getCurrentDirectory(
      currentDirectory,
      directoryTree
    );
    let subDirectoryList = directory?.subDir?.map(
      (subDirectory) => subDirectory.name
    );

    const fullArgument = subDirectoryList?.find((subDir) =>
      subDir.startsWith(fullArgs)
    );
    if (fullArgument) setCommand(mainCommand + ' ' + fullArgument);
  };

  const executeCommand = (input: string) => {
    const [cmd, ...args] = input.trim().split(' ');
    const handler = commandRegistry[cmd.toLowerCase()];

    if (!handler) {
      updateOutput(input, [`${cmd}: command not found`]);
      return;
    }

    const ctx: CommandContext = {
      currentDirectory,
      directoryTree,
      setCurrentDirectory,
      clearTerminal: () => {
        clearPromptHistory();
        clearOutputHistory();
      },
    };

    const result = handler(args.join(' '), ctx);

    if (result?.output) updateOutput(input, result.output);
    if (result?.error) updateOutput(input, result.error);
  };

  useEffect(() => {
    const keyDownHandler = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        addToPromptHistory(command);
        executeCommand(command);
        clearInput();
      } else if (event.ctrlKey && event.code === 'KeyL') {
        event.preventDefault();
        executeCommand(Constants.CLEAR_COMMAND);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        autoComplete();
      }
    };
    document.addEventListener('keydown', keyDownHandler);
    return () => {
      document.removeEventListener('keydown', keyDownHandler);
    };
  }, [command]);

  return (
    <Container>
      <HistoryLog outputHistory={outputHistory} />
      <CommandLine
        currentDirectory={currentDirectory}
        command={command}
        inputWidth={inputWidth}
        handleInputChange={handleInputChange}
      />
    </Container>
  );
};

export default Terminal;
