import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import  AppContextProvider  from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  // App-wide providers belong at the root so all routes share the same context/state.
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </BrowserRouter>,
)
