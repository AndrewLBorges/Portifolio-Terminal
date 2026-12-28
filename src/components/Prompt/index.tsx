import styled from 'styled-components';
import { colors, toneColors } from '../colors';

const Wrapper = styled.span`
    min-width: 0;
    overflow-wrap: anywhere;
`

const User = styled.span`
    color: ${colors.user};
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
