import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import store from "./redux/store.jsx";
import { Provider } from "react-redux";
import AuthProvider from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";
import { Toaster } from "react-hot-toast";   // ✅ ADD THIS

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <Provider store={store}>
        <ProductProvider>
          <App />
          <Toaster position="top-right" />   {/* ✅ ADD THIS */}
        </ProductProvider>
      </Provider>
    </AuthProvider>
  </StrictMode>
);
