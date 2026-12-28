import styled from 'styled-components';
import { toneColors } from '../colors';

const commands = ['help', 'about', 'ls', 'cd ..', 'clear'];

// Only for touch screens, where typing commands is slow
const Bar = styled.nav`
    display: none;

    @media (pointer: coarse) {
        display: flex;
        gap: 0.4rem;
        overflow-x: auto;
        padding: 0.5rem 1rem;
        padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
        border-top: 1px solid #333;
    }
`

const Button = styled.button`
    flex: 1;
    min-height: 44px;
    padding: 0 0.25rem;
    border: 1px solid #555;
    border-radius: 4px;
    background: none;
    color: ${toneColors.command};
    font: inherit;
    white-space: nowrap;
    touch-action: manipulation;

    &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
    }
`

type QuickCommandsProps = {
  label: string;
  onSelect: (command: string) => void;
};

const QuickCommands = ({ label, onSelect }: QuickCommandsProps) => (
  <Bar aria-label={label}>
    {commands.map((command) => (
      <Button
        key={command}
        type="button"
        // Keeps the on-screen keyboard as it was, open or closed
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => onSelect(command)}
      >
        {command}
      </Button>
    ))}
  </Bar>
);

export default QuickCommands;
