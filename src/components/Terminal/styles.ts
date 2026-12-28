import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;
    height: 100dvh;
    background-color: black;
    color: white;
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
`
