import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PracticeApp from "./PracticeApp.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* <PracticeApp /> */}
  </StrictMode>
);
