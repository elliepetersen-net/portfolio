import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "@ellie/ui/styles.css";
import "./styles/base.css";
import "./styles/portfolio.css";
import "./styles/workspace.css";
import "./styles/workspace-controls.css";
import "./styles/presentation.css";
import "./features/live-theme/live-theme.css";
import "./features/presentation/figma-presentation.css";
import "./styles/foundations.css";
import "./features/presentation/reference/reference-layout.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>,
);
