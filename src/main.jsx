import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AuthenForm from './Authenticate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthenForm />
  </StrictMode>,
)
