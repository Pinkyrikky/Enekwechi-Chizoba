import React from "react";
import ReactDOM from "react-dom/client";
import { flushSync } from "react-dom";
import "./index.css";
import App from "./App.jsx";

// The old site had a page per section. Send those addresses to the matching section.
const oldPages = {
  "/about": "#about",
  "/experiences": "#experience",
  "/works": "#work",
  "/contact": "#contact",
};
const section = oldPages[window.location.pathname.toLowerCase().replace(/\/$/, "")];
if (section) window.history.replaceState(null, "", "/" + section);

flushSync(() => {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});

if (window.location.hash) {
  document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
}
