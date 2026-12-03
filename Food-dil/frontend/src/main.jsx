import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import StoreContextProvider from './context/StoreContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StoreContextProvider>
      {/* support of context API, we can manage the state of our application more efficiently and avoid prop drilling. This allows us to share data across components without having to pass props down through multiple levels of the component tree. */}
       <App />
    </StoreContextProvider>
  </BrowserRouter>
)
