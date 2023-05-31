import { HistoryLine, OutputWrapper } from "./styles";
import { IHistoryLog } from "./types";

const HistoryLog = ({ outputHistory }: IHistoryLog) => {
    return (
        <>
            {
                outputHistory.map((outputObject, index) =>
                    <>
                        <HistoryLine key={`promptLine_${index}`}>{`portifolio@andrew:~${outputObject.currentDirectory}$ ${outputObject.prompt}`}</HistoryLine>

                        <OutputWrapper>
                            {
                                outputObject.outputList.map((output, innerIndex) => <HistoryLine key={`output_${index + innerIndex}`}>{output}</HistoryLine>)
                            }
                        </OutputWrapper>
                    </>
                )
            }
        </>
    )
}

export default HistoryLog;