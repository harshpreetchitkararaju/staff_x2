import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./context/Cont_u";
import { StaffProvider } from "./Staff_context";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <UserProvider>
      <StaffProvider>
        <App />
      </StaffProvider>
    </UserProvider>
  </BrowserRouter>
);