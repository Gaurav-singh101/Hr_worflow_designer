import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./style.css";

// Initialize MSW (Mock Service Worker)
async function initMSW() {
  if (import.meta.env.DEV) {
    const { setupWorker } = await import("msw/browser");
    const { mockHandlers } = await import("./api/mockHandlers");

    const worker = setupWorker(...mockHandlers);
    await worker.start({
      onUnhandledRequest: "bypass",
    });
  }
}

initMSW().then(() => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});
