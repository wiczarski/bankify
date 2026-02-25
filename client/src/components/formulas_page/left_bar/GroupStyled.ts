import styled from "styled-components";

const GroupStyled = styled.div`
  display: flex;
  flex-direction: column;
  border: 1px solid violet;
  border-radius: 16px;
  background: navy;
  margin: 1em 0.7em 0em 0.7em;

  & .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  & h1 {
    font-size: 2.2em;
    margin: 0.5em;
  }

  & .edit-icons {
    display: flex;
  }

  & i {
    position: relative;
    top: 0.25em;
    padding: 0.6em 0.8em;
    margin: 0em 0.35em;
    border-radius: 6px;
    font-size: 1em;
    color: var(--site-font-color);
  }

  & i:hover {
    background: var(--button-bg);
  }
`;

export default GroupStyled;
