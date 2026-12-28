import styled, { keyframes } from 'styled-components';
import { Messages } from '../../i18n/messages';
import { colors } from '../colors';
import { NOTE_FITS, NOTE_FOLDS, NOTE_WIDTH, ON_MONITOR } from '../layout';

const FOLD = '1.6rem';

const stick = keyframes`
    from {
        opacity: 0;
        transform: rotate(-3deg) scale(1.12);
    }
`

const Wrapper = styled.aside<{ $open: boolean }>`
    position: absolute;
    z-index: 1;
    right: 1.75rem;
    width: ${NOTE_WIDTH};
    transform: rotate(2.5deg);
    filter: drop-shadow(0 0.6rem 0.5rem rgba(8, 3, 24, 0.5));
    animation: ${stick} 180ms ease-out backwards;

    ${NOTE_FITS} {
        top: 1.5rem;
        /* Lands once the banner has finished printing */
        animation-delay: 950ms;
    }

    /* Stuck half on the glass, half on the monitor's frame */
    ${ON_MONITOR} {
        ${NOTE_FITS} {
            top: -1.5rem;
            right: -9rem;
            transform: rotate(4deg);
        }
    }

    ${NOTE_FOLDS} {
        display: ${({ $open }) => ($open ? 'block' : 'none')};
        right: 1rem;
        bottom: calc(100% + 1rem);
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`

const Paper = styled.div`
    position: relative;
    padding: 1rem 1.1rem 1.4rem;
    background: ${colors.paper};
    color: ${colors.ink};
    font-family: 'Gochi Hand', cursive;
    font-size: 1.25rem;
    line-height: 1.2;
    clip-path: polygon(
        0 0,
        100% 0,
        100% calc(100% - ${FOLD}),
        calc(100% - ${FOLD}) 100%,
        0 100%
    );

    /* The corner that has come unstuck */
    &::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: 0;
        width: ${FOLD};
        height: ${FOLD};
        background: ${colors.paperFold};
    }
`

const Title = styled.h2`
    margin-bottom: 0.3rem;
    font-size: 1.6rem;
`

const Command = styled.button`
    display: grid;
    grid-template-columns: 7.2rem 1fr;
    align-items: baseline;
    width: 100%;
    padding: 0.2rem 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    touch-action: manipulation;

    &:hover > :first-child {
        text-decoration: underline wavy 2px;
        text-underline-offset: 0.15em;
    }

    &:focus-visible {
        outline: 2px solid ${colors.ink};
        outline-offset: 1px;
    }

    @media (pointer: coarse) {
        padding: 0.45rem 0;
    }
`

const Name = styled.span`
    font-size: 1.4rem;
`

const commands = [
  'about',
  'projects',
  'skills',
  'experience',
  'contact',
  'ls',
  'clear',
  'help',
] as const;

type StickyNoteProps = {
  id: string;
  open: boolean;
  messages: Messages;
  onSelect: (command: string) => void;
};

const StickyNote = ({ id, open, messages, onSelect }: StickyNoteProps) => (
  <Wrapper id={id} $open={open} aria-label={messages.noteTitle}>
    <Paper>
      <Title>{messages.noteTitle}</Title>
      <ul>
        {commands.map((command) => (
          <li key={command}>
            <Command type="button" onClick={() => onSelect(command)}>
              <Name>{command}</Name>
              <span>{messages.note[command]}</span>
            </Command>
          </li>
        ))}
      </ul>
    </Paper>
  </Wrapper>
);

export default StickyNote;
