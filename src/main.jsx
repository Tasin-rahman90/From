import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import From from './Components/From'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <From/>
  </StrictMode>,
)
