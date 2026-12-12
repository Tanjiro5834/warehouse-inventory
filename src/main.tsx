import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { runMigrations } from "./storage/migration";
import { authService } from "./services/authService"; // <-- Add this
import App from "./App";
import "./index.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/geist-mono";

runMigrations();

// Seed admin on boot
authService.seedAdmin().catch(console.error); // <-- Add this

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element #root not found");

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
