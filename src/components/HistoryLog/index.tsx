import { formatPrompt } from '../../core/prompt';
import { HistoryLine, OutputWrapper } from './styles';
import { IHistoryLog } from './types';

const HistoryLog = ({ outputHistory }: IHistoryLog) => (
  <div role="log" aria-label="Terminal output">
    {outputHistory.map(({ prompt, currentDirectory, outputList }, index) => (
      <div key={index}>
        <HistoryLine>{`${formatPrompt(currentDirectory)} ${prompt}`}</HistoryLine>

        <OutputWrapper>
          {outputList.map((output, outputIndex) => (
            <HistoryLine key={outputIndex}>{output}</HistoryLine>
          ))}
        </OutputWrapper>
      </div>
    ))}
  </div>
);

export default HistoryLog;
