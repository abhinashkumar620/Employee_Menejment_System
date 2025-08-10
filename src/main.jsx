import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
// import AuthContext from "./context/AuthContext.jsx";
// import TasxContext from "./context/TasxContext.jsx";


createRoot(document.getElementById("root")).render(
  // <StrictMode>
    // {/* // <AuthContext> */}
      // {/* // <TasxContext> */}
        // <App />
      // {/* // </TasxContext> */}
    // {/* // </AuthContext> */}
  // {/* </StrictMode> */}
// this part is provide the AuthContext and TasxContext 


<AuthProvider>
  <App />
</AuthProvider>






);
