import styled from "styled-components";

const EditBarStyled = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5em 1.5em;
  background-color: var(--nav-editBar-bg);

  & .options {
    display: flex;
  }

  & button {
    color: var(--site-font-color);
    padding: 0.8em 1em;
    margin: 0em 0.5em;
    background: transparent;
    border: none;
    border-radius: 6px;
    min-width: 6em;
  }
  & button:hover {
    background: #1a161d;
  }
`;

export default EditBarStyled;
