import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Compo1 from './componenet/Compo1.jsx'
import Compo2 from './componenet/Compo2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Compo1 />
    <Compo2 />
  </StrictMode>,
)
