import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext.jsx";

import axios from "axios";

// Set default base URL globally
axios.defaults.baseURL = import.meta.env.BACKEND_UR || "http://localhost:5000/api";
console.log(axios.defaults.baseURL,"ur");




createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AppContextProvider>
        <App />
      </AppContextProvider>
    </BrowserRouter>
  </StrictMode>
);
