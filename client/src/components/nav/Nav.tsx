import React from "react";
import NavStyled from "./NavStyled";
import NavBtn from "./NavBtn";
import Switch from "./Switch";

export default function Nav() {
  return (
    <NavStyled>
      <div className="nav">
        <div className="nav-buttons">
          <NavBtn link="/formulas" text="Formuły" />
          <NavBtn link="/bankipedia" text="Bankipedia" />
          <NavBtn link="/contacts" text="Kontakty" />
        </div>

        <Switch
          left_class="male"
          left_span="Mężczyzna"
          right_class="female"
          right_span="Kobieta"
        />

        <i className="far fa-user-circle" />
      </div>
    </NavStyled>
  );
}
