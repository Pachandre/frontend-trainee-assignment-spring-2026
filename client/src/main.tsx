import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";

import { App } from "@/app";
import { AdDetails, AdEdit, AdsList } from "@/pages";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/shared/api";
import ErrorPage from "@pages/error-page/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <StrictMode>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </StrictMode>
    ),
    ErrorBoundary: ErrorPage,
    children: [
      {
        index: true,
        element: <Navigate to="/ads" replace />,
      },
      {
        path: "ads",
        Component: AdsList,
      },
      {
        path: "ads/:id",
        Component: AdDetails,
        children: [
          {
            path: "edit",
            Component: AdEdit,
          },
        ],
      },
    ],
  },
]);

const root = document.getElementById("root")!;

createRoot(root).render(<RouterProvider router={router} />);
