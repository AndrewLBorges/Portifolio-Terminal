import { useEffect, useRef, useState } from "react";
import { Container, Cursor, HistoryLine, Input } from "./styles";

const GrowingInput = () => {
    const [width, setWidth] = useState(0);

    const changeHandler = (evt: any) => {
        setWidth(evt.target.value.length);
    };

    return (
        <Input style={{ width: width + 'ch' }} autoFocus onChange={changeHandler} />
    )
};


const Terminal = () => {
    const [command, setCommand] = useState("");
    const [promptHistory, setPromptHistory] = useState<string[]>([]);
    const [inputWidth, setInputWidth] = useState(0);
    const [currentDirectory, setCurrentDirectory] = useState("portifolio@andrew:~$");

    const inputChangeHandler = (event: any) => {
        setInputWidth(event.target.value.length);
        setCommand(event.target.value);
    }

    const addToPromptHistory = (newPrompt: string) => {
        setPromptHistory([...promptHistory, newPrompt]);
    }

    useEffect(() => {
        const keyDownHandler = (event: KeyboardEvent) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                addToPromptHistory(command);
                setCommand("");
                setInputWidth(0);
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
                        promptHistory.map((prompLine, index) => <HistoryLine key={`promptLine_${index}`}>{currentDirectory}{prompLine}</HistoryLine>)
                    }
                </div>
                <Cursor>
                    {currentDirectory}
                    <Input style={{ width: (inputWidth) + 'ch' }} value={command} onChange={inputChangeHandler} autoFocus>
                    </Input>
                </Cursor>
            </Container >
        </>
    )
}

export default Terminal;