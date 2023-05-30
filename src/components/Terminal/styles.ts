import styled from 'styled-components';
import { keyframes } from 'styled-components';

export const Container = styled.div`
    background-color : black;
    height: 100vh;
    color: white;
    overflow-y: scroll;
    overflow-x: hidden;
    text-align: left;
    padding: 1rem;
`

export const Input = styled.input`
    border: 0;
    outline: none;
    background-color: black;
    color: white;
    position: relative;
    display: inline-block;
    font-family: 'Inconsolata', monospace;
    font-size: 2rem;
    margin-left: 1rem;

    &:focus {
        border: 0;
        outline: none;
    }
`

const blinking = keyframes`
    0% {
        opacity: 0;
    }
    40% {
        opacity: 0;
    }
    50% {
        opacity: 1;
    }
    90% {
        opacity: 1;
    }
    100% {
        opacity: 0;
    }
`

export const Cursor = styled.span`
    font-family: 'Inconsolata', monospace;
    font-size: 2rem;
    display: flex;

    &:after {
        content:"_";
        opacity: 0;
        animation: ${blinking} 1s infinite;
    }
`

export const HistoryLine = styled.p`
    font-family: 'Inconsolata', monospace;
    font-size: 2rem;
    margin-bottom : 1rem
`

export const OutputWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4rem;
`