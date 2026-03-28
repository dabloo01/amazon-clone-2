import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"; // ✅ ADD THIS

import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>   {/* ✅ IMPORTANT */}
        <App />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)