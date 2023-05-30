import { useEffect, useState } from "react";
import { Container, Cursor, HistoryLine, Input } from "./styles";

const Terminal = () => {
    const CLEAR_COMMAND = 'clear';
    const [command, setCommand] = useState("");
    const [promptHistory, setPromptHistory] = useState<string[]>([]);
    const [inputWidth, setInputWidth] = useState(0);
    const [currentDirectory, setCurrentDirectory] = useState("");
    const [output, setOutput] = useState("");
    const [outputHistory, setOutputHistory] = useState<string[]>([]);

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
        setOutput("");
    }

    const addToPromptHistory = (newPrompt: string) => {
        setPromptHistory([...promptHistory, newPrompt]);
    };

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
                currentOutput = 'ti amu, zi';
                setOutput(currentOutput);
                setOutputHistory([...outputHistory, currentOutput])
                break;
            default:
                currentOutput = `${command}: command not found`;
                setOutput(currentOutput);
                setOutputHistory([...outputHistory, currentOutput])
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

                        promptHistory.map((promptLine, index) =>
                            <>
                                <HistoryLine key={`promptLine_${index}`}>{`portifolio@andrew:~${currentDirectory}$ ${promptLine}`}</HistoryLine>
                                <HistoryLine key={`outputText_${index}`}>{outputHistory[index]}</HistoryLine>
                            </>)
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