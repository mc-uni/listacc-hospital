import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { AuthProvidex } from './providers/AuthProvider.jsx';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <AuthProvidex>
        <StrictMode>
          <App />
        </StrictMode>
      </AuthProvidex>
    </BrowserRouter>    
)
