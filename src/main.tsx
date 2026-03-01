// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";


import "./index.css";
import "./theme.css";


import { DesignSystemProvider } from "@site/designs";

import App from "./App";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <DesignSystemProvider locale="ar" theme="site">
            <App />
        </DesignSystemProvider>
    </StrictMode>
);
