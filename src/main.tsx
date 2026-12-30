import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { startSentry } from "./lib/sentry";
import "./index.css";

startSentry();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
