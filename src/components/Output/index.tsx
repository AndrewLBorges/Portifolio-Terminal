import { Output as OutputType, Segment } from '../../types/output';
import ProjectCards from '../ProjectCards';
import { CommandButton, Heading, List, Table, Text, Toned } from './styles';

export type SelectCommand = (command: string, insert?: boolean) => void;

type SegmentProps = { segment: Segment; onSelect: SelectCommand };

const SegmentView = ({ segment, onSelect }: SegmentProps) => {
  const { text, tone, command, insert } = segment;

  if (command === undefined) return <Toned $tone={tone}>{text}</Toned>;

  return (
    <CommandButton
      type="button"
      $tone={tone}
      onClick={(event) => {
        // The terminal focuses the input on click; onSelect decides that here
        event.stopPropagation();
        onSelect(command, insert);
      }}
    >
      {text}
    </CommandButton>
  );
};

type OutputProps = { output: OutputType; onSelect: SelectCommand };

const Output = ({ output, onSelect }: OutputProps) => {
  switch (output.type) {
    case 'heading':
      return <Heading>{output.text}</Heading>;

    case 'text':
      return (
        <Text>
          {output.segments.map((segment, index) => (
            <SegmentView key={index} segment={segment} onSelect={onSelect} />
          ))}
        </Text>
      );

    case 'list':
      return (
        <List>
          {output.items.map((segment, index) => (
            <li key={index}>
              <SegmentView segment={segment} onSelect={onSelect} />
            </li>
          ))}
        </List>
      );

    case 'projects':
      return <ProjectCards projects={output.projects} />;

    case 'table':
      return (
        <Table>
          {output.rows.map(({ label, description }, index) => [
            <dt key={`label_${index}`}>
              <SegmentView segment={label} onSelect={onSelect} />
            </dt>,
            <dd key={`description_${index}`}>{description}</dd>,
          ])}
        </Table>
      );
  }
};

export default Output;
