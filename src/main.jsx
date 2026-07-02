import { StrictMode } from "react";
import { createRoot} from "react-dom/client";
import "./App5.css";
import App5 from "./App5.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App5 />
  </StrictMode>
);