import styled from 'styled-components';
import { colors, toneColors } from '../colors';
import { NOTE_FITS, NOTE_FOLDS } from '../layout';

const commands = ['help', 'ls', 'cd ..', 'clear'];

// For touch screens, where typing is slow, and for windows too small to keep
// the sticky note on screen
const Bar = styled.nav`
    display: none;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
    border-top: 1px solid ${colors.line};

    @media (pointer: coarse) {
        display: flex;
    }

    ${NOTE_FOLDS} {
        display: flex;
    }
`

const Button = styled.button`
    flex: 1;
    min-height: 44px;
    padding: 0 0.25rem;
    border: 1px solid ${colors.line};
    border-radius: 4px;
    background: none;
    color: ${toneColors.command};
    font: inherit;
    white-space: nowrap;
    cursor: pointer;
    touch-action: manipulation;

    &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
    }
`

const NoteButton = styled(Button)`
    flex: 0 0 44px;
    display: grid;
    place-items: center;
    padding: 0;
    border-color: transparent;

    ${NOTE_FITS} {
        display: none;
    }
`

const NoteIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
    <g transform="rotate(4 16 16)">
      <path d="M3 3h26v18l-8 8H3z" fill={colors.paper} />
      <path d="M29 21h-8v8z" fill={colors.paperFold} />
      <path d="M8 10h16M8 15h13M8 20h8" stroke={colors.ink} strokeWidth="2" />
    </g>
  </svg>
);

// The terminal decides where the focus goes after a click
const keepFocus = (event: React.MouseEvent) => event.preventDefault();

type QuickCommandsProps = {
  label: string;
  noteLabel: string;
  noteId: string;
  noteOpen: boolean;
  onToggleNote: () => void;
  onSelect: (command: string) => void;
};

const QuickCommands = ({
  label,
  noteLabel,
  noteId,
  noteOpen,
  onToggleNote,
  onSelect,
}: QuickCommandsProps) => (
  <Bar aria-label={label}>
    {commands.map((command) => (
      <Button
        key={command}
        type="button"
        onMouseDown={keepFocus}
        onClick={() => onSelect(command)}
      >
        {command}
      </Button>
    ))}
    <NoteButton
      type="button"
      aria-label={noteLabel}
      aria-expanded={noteOpen}
      aria-controls={noteId}
      onMouseDown={keepFocus}
      onClick={onToggleNote}
    >
      <NoteIcon />
    </NoteButton>
  </Bar>
);

export default QuickCommands;
