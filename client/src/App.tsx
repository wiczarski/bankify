import React, {Suspense} from "react";
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";

import RootLayout from "./components/RootLayout";
import RootUser from "./components/account/RootUser";
import ContactsPage from "./pages/ContactsPage";
import BankipediaPage from "./pages/BankipediaPage";
import ErrorPage from "./pages/ErrorPage";
import Login from "./components/account/Login";
import Register from "./components/account/Register";

import {contentLoader, userLoader} from "./util/utils";
import dummyUser from "./util/dummyUser";

const LazyMainFormulas = React.lazy(
  () => import("./components/formulas_page/MainFormulas")
);

const router = createBrowserRouter([
  {
    path: "/user",
    element: <RootUser />,
    errorElement: <Navigate to="/error" replace />,
    children: [
      {
        path: "login",
        element: <Login />,
        errorElement: <ErrorPage />,
        loader: userLoader,
      },
      {
        path: "register",
        element: <Register />,
        errorElement: <ErrorPage />,
        loader: userLoader,
      },
    ],
  },
  {
    path: "/error",
    element: <ErrorPage />,
    loader: contentLoader,
  },
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Navigate to="/error" replace />,
    loader: contentLoader,
    children: [
      {path: "/", element: <Navigate to="/formulas" replace />},
      {path: "/contacts", element: <ContactsPage />, loader: contentLoader},
      {path: "/bankipedia", element: <BankipediaPage />, loader: contentLoader},
      {
        path: "/formulas",
        element: (
          <Suspense fallback={<div>Ładowanie...</div>}>
            <LazyMainFormulas groups={dummyUser.groups} />
          </Suspense>
        ),
        loader: contentLoader,
      },
      {path: "/*", element: <Navigate to="/error" replace />},
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
