import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./Commponent/Context/Context.jsx";
import {AllProductProvider} from "./Commponent/Context/AllProductContext.jsx"
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserProvider>
      <AllProductProvider>
      <StrictMode>
        <App />
      </StrictMode>
      </AllProductProvider>
    </UserProvider>
  </BrowserRouter>
);
