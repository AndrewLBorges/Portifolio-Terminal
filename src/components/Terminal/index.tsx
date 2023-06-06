import { useEffect, useState } from "react";
import { Container } from "./styles";
import { output } from "../../types/output";
import HistoryLog from "../HistoryLog";
import CommandLine from "../CommandLine";
import { DirectoryType } from "../../types/directory";
import { directoryTree } from "../../data/dirTree";

const Terminal = () => {
    const CLEAR_COMMAND = 'clear';
    const [inputWidth, setInputWidth] = useState(0);
    const [command, setCommand] = useState("");
    const [promptHistory, setPromptHistory] = useState<string[]>([]);
    const [currentDirectory, setCurrentDirectory] = useState("");
    const [outputHistory, setOutputHistory] = useState<output[]>([]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputWidth(event.target.value.length);
        setCommand(event.target.value);
    };

    const clearInput = () => {
        setCommand("");
        setInputWidth(0);
    };

    const clearPromptHistory = () => {
        setPromptHistory([]);
        clearInput();
    };

    const clearOutputHistory = () => {
        setOutputHistory([]);
    }

    const addToPromptHistory = (newPrompt: string) => {
        setPromptHistory([...promptHistory, newPrompt]);
    };

    const updateOutput = (command: string, newOutput: string[]) => {
        setOutputHistory([...outputHistory, { prompt: command, outputList: newOutput, currentDirectory: currentDirectory.trim().length > 0 ? `/${currentDirectory}` : currentDirectory }]);
    }

    const getCurrentDirectoryType = (currentDirectory: string, currentLeaf: DirectoryType): DirectoryType | null => {
        if (currentLeaf.name === currentDirectory)
            return currentLeaf;

        if (currentLeaf.subDir) {
            for (const leaf of currentLeaf.subDir) {
                const result: DirectoryType | null = getCurrentDirectoryType(currentDirectory, leaf)
                if (result)
                    return result;
            }
        }

        return null;
    }

    function findParentDirectory(directoryTree: DirectoryType, targetDirectory: DirectoryType): DirectoryType | null {
        if (directoryTree.subDir && directoryTree.subDir.includes(targetDirectory)) {
          return directoryTree;
        }
      
        if (directoryTree.subDir) {
          for (const subDirectory of directoryTree.subDir) {
            const parentDirectory = findParentDirectory(subDirectory, targetDirectory);
            if (parentDirectory) {
              return parentDirectory;
            }
          }
        }
      
        return null;
      }

    const subDirIsFile = (subDirList: DirectoryType[] | undefined, argument: string) => {
        return subDirList?.filter((subDir) => subDir.name === argument)[0].isFile;
    }

    const executeCommand = (fullCommand: string) => {

        const [command, ...args] = fullCommand.trim().split(' ');
        const fullArg = args.join(' ')

        let currentOutput: string[] = [];
        let directory: DirectoryType | null = getCurrentDirectoryType(currentDirectory, directoryTree);
        let subDirectoryList = directory?.subDir?.map((subDirectory) => subDirectory.name);

        switch (command) {
            case 'clear':
                clearPromptHistory();
                clearOutputHistory();
                break;
            case 'ls':
                updateOutput(fullCommand, subDirectoryList ?? []);
                break;
            case 'cd':
                if (fullArg === '..') {
                    if(directory) {
                        const parentDirectory = findParentDirectory(directoryTree, directory);
                        setCurrentDirectory(parentDirectory?.name ?? '');
                    }
                } else if (!subDirectoryList?.includes(fullArg)) {
                    currentOutput = [`${command}: ${fullArg}: No such file or directory`];
                } else if (subDirIsFile(directory?.subDir, fullArg)) {
                    currentOutput = [`${command}: ${fullArg}: Not a directory`];
                }
                else
                    setCurrentDirectory(`${fullArg}`);

                updateOutput(fullCommand, currentOutput?.length > 0 ? currentOutput : []);
                break;
            default:
                currentOutput = [`${command}: command not found`];
                updateOutput(fullCommand, currentOutput);
                break;
        }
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
                executeCommand(CLEAR_COMMAND);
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
            <CommandLine currentDirectory={currentDirectory} command={command} inputWidth={inputWidth} handleInputChange={handleInputChange} />
        </Container >
    );
}

export default Terminal;