import styled from "styled-components";

const InputStyled = styled.div`
  display: flex;
  flex-direction: column;

  & label {
    font-size: 1.25em;
    margin: 0.5em;
  }

  & input {
    padding: 0.25em 0.125em;
    font-size: 1em;
    max-width: 14em;
    margin-bottom: 1em;
  }
`;

export default InputStyled;
