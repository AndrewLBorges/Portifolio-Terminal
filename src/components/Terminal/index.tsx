import { useEffect, useState } from "react";
import { Container } from "./styles";
import { output } from "../../types/output";
import HistoryLog from "../HistoryLog";
import CommandLine from "../CommandLine";

const Terminal = () => {
    const CLEAR_COMMAND = 'clear';
    const [inputWidth, setInputWidth] = useState(0);
    const [command, setCommand] = useState("");
    const [promptHistory, setPromptHistory] = useState<string[]>([]);
    const [currentDirectory, setCurrentDirectory] = useState("");
    const [outputHistory, setOutputHistory] = useState<output[]>([]);

    // Teste
    const directories = ['Projeto 1', 'Projeto 2', 'Projeto 3'];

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
        setOutputHistory([...outputHistory, { prompt: command, outputList: newOutput }]);
    }

    const executeCommand = (fullCommand: string) => {

        const args = fullCommand.trim().split(' ');

        const command = args[0];
        const arg1 = args[1];

        let currentOutput
        switch (command) {
            case 'clear':
                clearPromptHistory();
                clearOutputHistory();
                break;
            case 'ls':
                updateOutput(fullCommand, directories);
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
            <HistoryLog outputHistory={outputHistory} currentDirectory={currentDirectory} />
            <CommandLine currentDirectory={currentDirectory} command={command} inputWidth={inputWidth} handleInputChange={handleInputChange} />
        </Container >
    );
}

export default Terminal;