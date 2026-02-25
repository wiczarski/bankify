import styled from "styled-components";

const SubgroupStyled = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 2em;

  &:hover {
    --g-bg-hov: var(--group-bg-hover);
    --g-shad-hov: var(--group-bg-shadow-hover);
  }

  & .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1em 1.5em;
    border-color: red;
    border-radius: 5px;
    background-color: var(--g-bg-hov, var(--group-bg));
    box-shadow: 1px -0.5px 1.5px 1px var(--g-shad-hov, var(--group-bg-shadow));
    margin-right: 0.5em;

    h1 {
      margin: 0px;
      color: white;
      font-size: 1.75em;
    }

    i {
      position: relative;
      top: 0.25em;
      padding: 0.6em 0.8em;
      margin: 0em 0.35em;
      border-radius: 6px;
      font-size: 1em;
      color: var(--site-font-color);
    }

    i:hover {
      background: var(--button-bg);
    }
  }
`;

export default SubgroupStyled;
