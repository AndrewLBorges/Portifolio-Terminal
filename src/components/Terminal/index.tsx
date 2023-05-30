import { useEffect, useState } from "react";
import { Container, Cursor, HistoryLine, Input, OutputWrapper } from "./styles";

type output = {
    prompt: string;
    outputList: string[];
};

const Terminal = () => {
    const CLEAR_COMMAND = 'clear';
    const [command, setCommand] = useState("");
    const [promptHistory, setPromptHistory] = useState<string[]>([]);
    const [inputWidth, setInputWidth] = useState(0);
    const [currentDirectory, setCurrentDirectory] = useState("");
    const [outputHistory, setOutputHistory] = useState<output[]>([]);

    // Teste
    const directories = ['Projeto 1', 'Projeto 2', 'Projeto 3'];

    const inputChangeHandler = (event: any) => {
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
        setOutputHistory([...outputHistory, {prompt : command, outputList: newOutput}]);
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
                updateOutput(command, directories);
                break;
            default:
                currentOutput = [`${command}: command not found`];
                updateOutput(command, currentOutput);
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
        <>
            <Container>
                <div>
                    {
                        outputHistory.map((outputObject, index) => 
                        <>
                            <HistoryLine key={`promptLine_${index}`}>{`portifolio@andrew:~${currentDirectory}$ ${outputObject.prompt}`}</HistoryLine>

                            <OutputWrapper>
                                {
                                    outputObject.outputList.map((output, innerIndex) => <HistoryLine key={`output_${index + innerIndex}`}>{output}</HistoryLine>)
                                }
                            </OutputWrapper>
                        </>
                        )
                    }
                </div>
                <Cursor>
                    {`portifolio@andrew:~${currentDirectory}$`}
                    <Input style={{ width: (inputWidth) + 'ch' }} value={command} onChange={inputChangeHandler} autoFocus>
                    </Input>
                </Cursor>
            </Container >
        </>
    )
}

export default Terminal;