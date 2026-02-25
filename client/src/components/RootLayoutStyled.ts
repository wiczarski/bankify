import styled from "styled-components";

type Props = {
  nav_height: number;
};

const RootLayoutStyled = styled.div<Props>`
  display: flex;
  flex-direction: column;

  nav {
    width: 100%;
    position: fixed;
    z-index: 100;
  }

  main {
    margin-top: ${(props) => `${props.nav_height}px`};
  }
`;

export default RootLayoutStyled;
