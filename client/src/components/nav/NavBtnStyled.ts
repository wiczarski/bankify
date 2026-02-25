import styled from "styled-components";

const NavBtnStyledStyled = styled.div`
  & button {
    margin: 0px 0.75em;
    padding: 0.5em 0.5em;
    border: none;
    border-radius: 10px;
    background-color: transparent;
    font-size: 1.5em;
    font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
    color: var(--b-hover, var(--b-active, var(--navBtn)));
    text-shadow: var(--t-s, none);
    cursor: pointer;
  }

  & button:hover {
    --t-s: 0px 0px 15px var(--b-hover, var(--b-active, var(--navBtn)));
    --b-hover: var(--navBtn-hover);
  }
  & .active button {
    text-decoration: underline;
    text-underline-offset: 0.4em;
  }
`;

export default NavBtnStyledStyled;
