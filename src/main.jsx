import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./styles/global.css";
import "./styles/themes.css";
import "./styles/navbar.css";
import "./styles/todoform.css";
import "./styles/todocard.css";
import "./styles/filters.css";
import "./styles/themeswitcher.css";
import "./styles/floatingbutton.css";
import "./styles/emptystate.css";
import "./styles/responsive.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);