import styled from "styled-components";

type LeftBarContainerStyledProps = {
  nav_height: number;
};

const LeftBarContainerStyled = styled.div<LeftBarContainerStyledProps>`
  width: 250px;

  .left_bar {
    position: fixed;
    top: ${(props) => `${props.nav_height}px`};
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    width: 250px;
    height: ${(props) => `calc(100vh - ${props.nav_height}px)`};
    background-color: var(--leftNav-male-bg);
  }
`;

export default LeftBarContainerStyled;
