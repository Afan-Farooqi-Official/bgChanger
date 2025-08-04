import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <div className="text-4xl text-pink-600">Hello Tailwind</div> */}
    <App />
  </StrictMode>,
)
