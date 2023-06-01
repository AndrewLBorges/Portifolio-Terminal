import { ICommandLine } from "./types";
import { Cursor, Input } from "./styles";

const CommandLine = ({ currentDirectory, command, inputWidth, handleInputChange }: ICommandLine) => {

    if (currentDirectory.trim().length > 0)
        currentDirectory = `/${currentDirectory}`;
    return (
        <Cursor>
            {`portifolio@andrew:~${currentDirectory}$`}
            <Input style={{ width: (inputWidth) + 'ch' }} value={command} onChange={handleInputChange} autoFocus>
            </Input>
        </Cursor>
    );
};

export default CommandLine;