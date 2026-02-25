import React, {useEffect, useMemo, useState} from "react";
import {Outlet} from "react-router-dom";

import RootLayoutStyled from "./RootLayoutStyled";
import Nav from "./nav/Nav";
import InfoModal from "./modals/InfoModal";
import Footer from "./footer/Footer";
import {viewActions} from "../store/slice-view";
import {useAppDispatch} from "../store/hooks";

export const NavHeightContext = React.createContext<number>(0);

export default function RootLayout() {
  const dispatch = useAppDispatch();
  const [navHeight, setNavHeight] = useState<number>(0);

  useEffect(() => {
    const navEl = document.getElementsByTagName("nav")[0] as
      | HTMLElement
      | undefined;
    if (!navEl) return;

    const height = navEl.getBoundingClientRect().height;
    setNavHeight(height);
    dispatch(viewActions.setNavHeight(height));
  }, [dispatch]);

  const ctxValue = useMemo(() => navHeight, [navHeight]);

  return (
    <NavHeightContext.Provider value={ctxValue}>
      <RootLayoutStyled nav_height={navHeight}>
        <InfoModal />
        <nav>
          <Nav />
        </nav>
        <main>
          <Outlet />
        </main>
        <footer>
          <Footer />
        </footer>
      </RootLayoutStyled>
    </NavHeightContext.Provider>
  );
}
