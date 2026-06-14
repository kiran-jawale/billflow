import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "./contexts/ThemeContext";
import { createBrowserRouter,createRoutesFromElements,Route,RouterProvider } from "react-router";
import ReactDOM from "react-dom/client";

import Layout from './pages/Layout/Layout'
import Home from './pages/Home/Home'
import Play from './pages/Play/Play'
import Data from './pages/Data/Data'
import Invoice from './pages/Invoice/Invoice'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="play" element={<Play />} />
      <Route path="data" element={<Data />} />
      <Route path="invoice" element={<Invoice />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>

);
