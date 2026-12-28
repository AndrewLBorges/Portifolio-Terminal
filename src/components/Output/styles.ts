import styled from 'styled-components';
import { Tone } from '../../types/output';
import { toneColors } from '../colors';

export const Title = styled.h1`
    font-size: 1.6em;
    font-weight: 700;
`

export const Heading = styled.h2`
    font-weight: 700;
    color: ${toneColors.directory};
    overflow-wrap: anywhere;

    p + & {
        margin-top: 0.6em;
    }
`

export const Text = styled.p`
    max-width: 75ch;
    overflow-wrap: anywhere;
`

export const List = styled.ul`
    display: flex;
    flex-wrap: wrap;
    column-gap: 4ch;
`

export const Table = styled.dl`
    display: grid;
    grid-template-columns: max-content 1fr;
    column-gap: 3ch;
    align-items: baseline;

    @media (pointer: coarse) {
        row-gap: 0.5em;
    }
`

export const Toned = styled.span<{ $tone?: Tone }>`
    color: ${({ $tone }) => ($tone ? toneColors[$tone] : 'inherit')};
`

export const CommandButton = styled.button<{ $tone?: Tone }>`
    display: inline;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    text-align: inherit;
    color: ${({ $tone }) => ($tone ? toneColors[$tone] : 'inherit')};
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.25em;
    cursor: pointer;
    touch-action: manipulation;

    &:hover {
        text-decoration-thickness: 2px;
    }

    &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
    }

    /* Larger tap area that doesn't move the text around it */
    @media (pointer: coarse) {
        position: relative;

        &::after {
            content: '';
            position: absolute;
            inset: -0.3em -0.5ch;
        }
    }
`
