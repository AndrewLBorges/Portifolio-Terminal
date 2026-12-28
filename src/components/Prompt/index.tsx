import styled from 'styled-components';
import { toneColors } from '../colors';

const Wrapper = styled.span`
    min-width: 0;
    overflow-wrap: anywhere;
`

const User = styled.span`
    color: ${toneColors.command};
`

const Path = styled.span`
    color: ${toneColors.directory};
`

const Prompt = ({ currentDirectory }: { currentDirectory: string }) => (
  <Wrapper>
    <User>visitor@andrew</User>:
    <Path>~{currentDirectory && `/${currentDirectory}`}</Path>$
  </Wrapper>
);

export default Prompt;
