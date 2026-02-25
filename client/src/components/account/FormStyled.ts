import styled from "styled-components";

const FormStyled = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  & h1 {
    font-size: 2.5em;
  }

  & .buttons-container {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-top: 2em;
  }

  & .switch-link {
    margin: 0px 1em;
    color: white;
  }

  & .switch-link:hover {
    color: var(--navBtn-hover);
  }

  & button {
    margin: 0px 0.5em;
    padding: 0.35em 0.75em;
  }
`;

export default FormStyled;
