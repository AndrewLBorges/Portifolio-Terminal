import styled from 'styled-components';
import { colors } from '../colors';
import { NOTE_FITS, NOTE_FOLDS, NOTE_WIDTH } from '../layout';

export const Container = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100vh;
    height: 100dvh;
    background-color: ${colors.screen};
    color: ${colors.text};
    font-family: 'Inconsolata', monospace;
    font-size: clamp(1.125rem, 0.9rem + 1.1vw, 1.5rem);
    line-height: 1.4;
    text-align: left;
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
    @media ${NOTE_FITS} {
        padding: 1.5rem calc(${NOTE_WIDTH} + 3.5rem) 1.5rem 2rem;
    }
`

/** The note hangs from the top on wide screens, and above the bar on others. */
export const Controls = styled.div`
    @media ${NOTE_FOLDS} {
        position: relative;
    }
`
