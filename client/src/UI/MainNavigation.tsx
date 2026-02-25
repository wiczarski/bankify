import React from "react";
import {NavLink, useNavigate} from "react-router-dom";
import MainNavigationStyled from "./MainNavigationStyled";

export default function MainNavigation() {
  const navigate = useNavigate();

  const handleHomeBtn = () => {
    navigate("/");
  };

  return (
    <MainNavigationStyled>
      <header>
        <nav>
          <button type="button" onClick={handleHomeBtn}>
            Home
          </button>

          <ul>
            <li>
              <NavLink
                to="/formulas"
                className={({isActive}) => (isActive ? "active" : undefined)}
                end
              >
                Formulas
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/bankipedia"
                className={({isActive}) => (isActive ? "active" : undefined)}
              >
                Bankipedia
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contacts"
                className={({isActive}) => (isActive ? "active" : undefined)}
              >
                Contacts
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </MainNavigationStyled>
  );
}
