import styled, { css, keyframes } from 'styled-components';

export const Line = styled.div`
    display: flex;
    flex-wrap: wrap;
    column-gap: 1ch;
`

export const InputArea = styled.div`
    display: grid;
    flex: 1;
    /* Below this, the input moves to its own line under the prompt */
    min-width: 12ch;
`

// Both layers must lay text out identically to stay aligned
const layer = css`
    grid-area: 1 / 1;
    min-width: 0;
    font: inherit;
    line-height: inherit;
    letter-spacing: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`

export const Mirror = styled.div`
    ${layer}
`

export const Input = styled.textarea`
    ${layer}
    width: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    outline: none;
    resize: none;
    overflow: hidden;
    background: transparent;
    color: transparent;
    caret-color: transparent;

    &::selection {
        background: rgba(255, 255, 255, 0.35);
    }
`

const blinking = keyframes`
    0%, 40% {
        border-color: transparent;
    }
    50%, 90% {
        border-color: currentColor;
    }
    100% {
        border-color: transparent;
    }
`

export const Cursor = styled.span`
    border-bottom: 2px solid currentColor;
    animation: ${blinking} 1s infinite;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`
