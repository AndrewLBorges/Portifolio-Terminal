import { OutputEntry } from '../../types/output';
import Output, { SelectCommand } from '../Output';
import Prompt from '../Prompt';
import { Entry, PromptLine } from './styles';

type HistoryLogProps = {
  label: string;
  outputHistory: OutputEntry[];
  onSelect: SelectCommand;
};

const HistoryLog = ({ label, outputHistory, onSelect }: HistoryLogProps) => (
  <div role="log" aria-label={label}>
    {outputHistory.map(({ prompt, currentDirectory, output }, index) => (
      <Entry key={index}>
        {prompt !== undefined && (
          <PromptLine>
            <Prompt currentDirectory={currentDirectory} /> {prompt}
          </PromptLine>
        )}
        {output.map((item, itemIndex) => (
          <Output key={itemIndex} output={item} onSelect={onSelect} />
        ))}
      </Entry>
    ))}
  </div>
);

export default HistoryLog;
