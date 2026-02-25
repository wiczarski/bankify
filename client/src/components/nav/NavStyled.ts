import styled from "styled-components";

const NavStyled = styled.div`
  display: flex;
  flex-direction: column;

  & .nav {
    display: flex;
    justify-content: space-between;
    padding: 1.5em 0;
    background: var(--nav-female-bg);
  }

  & .nav-buttons {
    display: flex;
    justify-content: space-between;
    text-align: center;
    margin-left: 2em;

    a {
      cursor: default;
    }
  }

  & i {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0px;
    margin-right: 1em;
    font-size: 2.2em;
    color: rgba(128, 128, 128, 0.7);
  }
`;

export default NavStyled;
