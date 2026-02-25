import React from "react";
import ReactDOM from "react-dom/client";
import {Provider} from "react-redux";

import App from "./App";
import "./index.css";
import "./root.css";

import store from "./store";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Missing #root element");
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
