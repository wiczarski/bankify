import React from "react";
import {NavLink} from "react-router-dom";
import NavBtnStyled from "./NavBtnStyled";

type Props = {
  link: string;
  text: string;
};

export default function NavBtn({link, text}: Props) {
  return (
    <NavBtnStyled>
      <NavLink to={link} className={({isActive}) => (isActive ? "active" : "")}>
        <button type="button">{text}</button>
      </NavLink>
    </NavBtnStyled>
  );
}
