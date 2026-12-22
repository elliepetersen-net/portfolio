import React from "react";
import { ThemeProvider } from "@ellie/ui";
import { Route, Routes, useLocation } from "react-router";
import PortfolioShell from "./layouts/PortfolioShell.jsx";
import { StudioProvider } from "./layouts/StudioContext.jsx";
import { getRoute } from "./data/routes.jsx";
import { routePaths } from "./data/route-paths.js";

function RouteScreen() {
    const { pathname } = useLocation();
    return <PortfolioShell route={getRoute(pathname)} />;
}

export default function App() {
    return (
        <ThemeProvider applyToDocument={false}>
            <StudioProvider>
                <Routes>
                    {routePaths.map(({ href }) => (
                        <Route
                            key={href}
                            path={href}
                            element={<RouteScreen />}
                        />
                    ))}
                    <Route path="*" element={<RouteScreen />} />
                </Routes>
            </StudioProvider>
        </ThemeProvider>
    );
}
