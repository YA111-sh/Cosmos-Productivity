import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { store } from "@/app/store";
import AppLayout from "@/layouts/app-layout/AppLayout";
import Dashboard from "@/pages/dashboard/Dashboard";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            {/* /todo — stubbed; Phase 2 will fill this in */}
            <Route path="todo" element={<TodoStub />} />
          </Route>
        </Routes>
      </BrowserRouter>

      {/* Global toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--bg-card)",
            color: "var(--text-primary)",
            border: "1px solid var(--border)",
          },
        }}
      />
    </Provider>
  </React.StrictMode>,
);

/* Minimal stub page for /todo route (Phase 2 placeholder) */
function TodoStub() {
  return (
    <div className="flex items-center justify-center h-full">
      <p className="text-text-secondary text-sm">
        Todo module coming in Phase 2…
      </p>
    </div>
  );
}
