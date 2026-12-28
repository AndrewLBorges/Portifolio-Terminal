import styled from 'styled-components';
import { colors, toneColors } from '../colors';
import { NOTE_FITS, NOTE_FOLDS, NOTE_WIDTH, ON_MONITOR } from '../layout';

/** The window in 2D; in 3D, the room places it on the monitor. */
export const Frame = styled.div`
    container-type: inline-size;
    height: 100vh;
    height: 100dvh;

    &[data-on-monitor='true'] {
        position: fixed;
        z-index: 1;
        top: 0;
        left: 0;
    }
`

export const Container = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: ${colors.screen};
    color: ${colors.text};
    font-family: 'Inconsolata', monospace;
    font-size: clamp(1.125rem, 0.9rem + 1.1cqw, 1.5rem);
    line-height: 1.4;
    text-align: left;

    ${ON_MONITOR} {
        border-radius: 3% / 4%;

        /* Scanlines, and glass that darkens towards its edges */
        &::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            pointer-events: none;
            background:
                radial-gradient(ellipse at center, transparent 62%, rgba(6, 2, 20, 0.55)),
                linear-gradient(115deg, rgba(255, 255, 255, 0.07), transparent 38%),
                repeating-linear-gradient(rgba(6, 2, 20, 0.22) 0 1px, transparent 1px 4px);
        }
    }
`

export const Screen = styled.div`
    box-sizing: border-box;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 1rem;
    scrollbar-color: ${colors.line} transparent;

    /* A column for the sticky note, so it never covers text */
    ${NOTE_FITS} {
        padding: 1.5rem calc(${NOTE_WIDTH} + 3.5rem) 1.5rem 2rem;
    }

    /* There, most of the note hangs off the glass */
    ${ON_MONITOR} {
        ${NOTE_FITS} {
            padding-right: 9rem;
        }
    }
`

/** The note hangs from the top on wide screens, and above the bar on others. */
export const Controls = styled.div`
    ${NOTE_FOLDS} {
        position: relative;
    }
`

export const ViewButton = styled.button<{ $in3d: boolean }>`
    /* On small windows in 2D the welcome and \`help\` lead to the 3D view */
    display: ${({ $in3d }) => ($in3d ? 'block' : 'none')};
    position: fixed;
    z-index: 2;
    right: 1.5rem;
    bottom: 1.5rem;
    min-height: 44px;
    padding: 0 1.25rem;
    border: 1px solid ${toneColors.command};
    border-radius: 4px;
    background: ${colors.screen};
    color: ${toneColors.command};
    font: 1.125rem 'Inconsolata', monospace;
    cursor: pointer;

    &:hover {
        background: ${colors.line};
    }

    &:focus-visible {
        outline: 2px solid ${colors.text};
        outline-offset: 2px;
    }

    @media (min-width: 760px) {
        display: block;
    }

    @media (min-width: 760px) and (pointer: coarse) {
        bottom: ${({ $in3d }) => ($in3d ? '1.5rem' : '5.5rem')};
    }
`

export const Hint = styled.p`
    position: fixed;
    z-index: 2;
    left: 1.5rem;
    bottom: 1.5rem;
    box-sizing: border-box;
    max-width: calc(100vw - 14.5rem);
    padding: 0.6rem 0.9rem;
    border-radius: 4px;
    background: rgba(28, 20, 51, 0.85);
    color: ${colors.text};
    font: 1rem/1.4 'Inconsolata', monospace;
    text-align: left;
    pointer-events: none;

    /* Leaves the desk clear, where the disks are */
    @media (max-width: 1099.98px) {
        top: 1rem;
        right: 1rem;
        bottom: auto;
        left: 1rem;
        max-width: none;
    }
`
